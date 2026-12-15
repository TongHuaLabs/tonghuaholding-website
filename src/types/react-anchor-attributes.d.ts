// gatsby-plugin-react-i18next@3 types its Link with a Pick<> of props taken from
// an older @types/react. These keys no longer exist on anchors, so Pick<> makes
// them required. Re-declare them as optional to keep the plugin's Link usable.
import 'react';

declare module 'react' {
  interface AnchorHTMLAttributes<T> {
    placeholder?: string | undefined;
    onResize?: ReactEventHandler<T> | undefined;
    onResizeCapture?: ReactEventHandler<T> | undefined;
    onPointerEnterCapture?: PointerEventHandler<T> | undefined;
    onPointerLeaveCapture?: PointerEventHandler<T> | undefined;
  }
}
