import { useState } from 'react';
import type { ImgHTMLAttributes, SyntheticEvent } from 'react';

export interface ReactFullImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'onLoad'> {
  /**
   * 附加在根节点上的类名。
   */
  className?: string;
  /**
   * 图片入场动画。`blur` 为加载完成后由模糊淡入清晰。
   * @default null
   */
  animation?: 'blur' | null;
  /**
   * 图片加载完成回调，语义与原生 img 的 onLoad 一致。
   */
  onLoad?: (event: SyntheticEvent<HTMLImageElement, Event>) => void;
}

const CLASS_NAME = 'react-full-image';

/**
 * 铺满视口的背景图片组件。渲染一个原生 `img`，加载完成后把 `data-loaded` 置为 `true`，
 * 配合 `animation="blur"` 实现由模糊到清晰的入场效果。其余属性原样透传给 `img`。
 */
export const ReactFullImage = ({
  className,
  animation = null,
  onLoad,
  ...props
}: ReactFullImageProps) => {
  const [loaded, setLoaded] = useState(false);

  const handleLoad = (event: SyntheticEvent<HTMLImageElement, Event>) => {
    setLoaded(true);
    onLoad?.(event);
  };

  return (
    <img
      data-component={CLASS_NAME}
      data-animation={animation ?? undefined}
      data-loaded={loaded}
      onLoad={handleLoad}
      className={[CLASS_NAME, className].filter(Boolean).join(' ')}
      {...props}
    />
  );
};

export default ReactFullImage;
