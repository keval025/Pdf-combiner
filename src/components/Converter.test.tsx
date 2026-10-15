// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Converter } from './Converter';

beforeAll(() => {
  // jsdom has no object URL support.
  URL.createObjectURL = vi.fn(() => 'blob:mock');
  URL.revokeObjectURL = vi.fn();
});

const image = (name: string, type = 'image/jpeg') =>
  new File([new Uint8Array([0xff, 0xd8, 0xff])], name, { type });

describe('<Converter />', () => {
  it('lists added images and allows reordering and removal', async () => {
    const user = userEvent.setup();
    render(<Converter />);

    await user.upload(screen.getByTestId('file-input'), [image('one.jpg'), image('two.jpg')]);

    const list = screen.getByRole('list', { name: /selected images/i });
    const names = () =>
      within(list)
        .getAllByRole('listitem')
        .map((li) => li.textContent);
    expect(names()[0]).toContain('one.jpg');
    expect(screen.getByRole('button', { name: /convert 2 images/i })).toBeEnabled();

    await user.click(screen.getByRole('button', { name: 'Move two.jpg up' }));
    expect(names()[0]).toContain('two.jpg');

    await user.click(screen.getByRole('button', { name: 'Remove one.jpg' }));
    expect(names()).toHaveLength(1);
    expect(screen.getByRole('button', { name: /convert 1 image to pdf/i })).toBeInTheDocument();
  });

  it('reports unsupported files', async () => {
    const user = userEvent.setup({ applyAccept: false });
    render(<Converter />);

    await user.upload(screen.getByTestId('file-input'), image('anim.gif', 'image/gif'));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'anim.gif: only JPG and PNG images are supported',
    );
    expect(screen.queryByRole('list', { name: /selected images/i })).not.toBeInTheDocument();
  });
});
