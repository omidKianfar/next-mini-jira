'use client';

import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import { useSignedUrl } from '@/src/hooks/file-uploader/use-signed-url';
import 'yet-another-react-lightbox/styles.css';

interface LightBoxProps {
  children: React.ReactNode;
  url: string;
}

const LightBoxComponent = ({ children, url }: LightBoxProps) => {
  const [open, setOpen] = useState<boolean>(false);

  const resolvedUrl = useSignedUrl(url);

  return (
    <>
      <Lightbox
        open={open && Boolean(resolvedUrl)}
        close={() => setOpen(false)}
        plugins={[Zoom]}
        slides={resolvedUrl ? [{ src: resolvedUrl }] : []}
        render={{
          buttonPrev: () => null,
          buttonNext: () => null,
        }}
      />

      <div onClick={() => setOpen(true)}>{children}</div>
    </>
  );
};

export default LightBoxComponent;
