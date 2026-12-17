import { expect, test } from '@rstest/core';
import { fireEvent, render, screen } from '@testing-library/react';
import ReactFullImage, { ReactFullImage as NamedFullImage } from '../src';
import { ReactFullImage as DirectFullImage } from '../src/full-image';

test('默认是具名导出与默认导出指向同一组件', () => {
  expect(ReactFullImage).toBe(NamedFullImage);
  expect(ReactFullImage).toBe(DirectFullImage);
});

test('渲染原生 img，并带上组件标识', () => {
  const { container } = render(<ReactFullImage alt="背景图" />);
  const img = container.querySelector('img')!;
  expect(img).toBeInTheDocument();
  expect(img).toHaveAttribute('data-component', 'react-full-image');
  expect(img).toHaveAttribute('alt', '背景图');
});

test('未指定 animation 时不输出 data-animation', () => {
  const { container } = render(<ReactFullImage />);
  const img = container.querySelector('img')!;
  expect(img).not.toHaveAttribute('data-animation');
  expect(img).toHaveAttribute('data-loaded', 'false');
});

test('animation=blur 时输出 data-animation="blur"', () => {
  const { container, rerender } = render(<ReactFullImage animation="blur" />);
  expect(container.querySelector('img')).toHaveAttribute('data-animation', 'blur');

  rerender(<ReactFullImage />);
  expect(container.querySelector('img')).not.toHaveAttribute('data-animation');
});

test('加载完成后 data-loaded 变为 true，且外部 onLoad 仍被调用', () => {
  let called = 0;
  const onLoad = () => {
    called += 1;
  };
  const { container } = render(<ReactFullImage animation="blur" onLoad={onLoad} />);
  const img = container.querySelector('img')!;
  expect(img).toHaveAttribute('data-loaded', 'false');

  fireEvent.load(img);

  expect(img).toHaveAttribute('data-loaded', 'true');
  expect(called).toBe(1);
});

test('className 附加在基础类名之后', () => {
  const { container } = render(<ReactFullImage className="my-bg" />);
  expect(container.querySelector('img')).toHaveClass('react-full-image', 'my-bg');
});

test('其余 img 属性原样透传', () => {
  const { container } = render(
    <ReactFullImage src="/images/bg.jpg" style={{ backgroundColor: '#eef4fa' }} />,
  );
  const img = container.querySelector('img')!;
  expect(img).toHaveAttribute('src', '/images/bg.jpg');
  expect(img).toHaveStyle({ backgroundColor: '#eef4fa' });
});
