import classNames from 'classnames';
import React from 'react';
import {
  FacebookShareButton,
  FacebookLegacyIcon,
  XShareButton,
  XLegacyIcon,
  LineShareButton,
  LineLegacyIcon,
  EmailShareButton,
  EmailLegacyIcon,
  TelegramShareButton,
  TelegramLegacyIcon,
} from 'react-share';

type ShareButtonProps = {
  url: string;
  className?: string;
};

const size = 32;

const ShareButton: React.FC<ShareButtonProps> = ({ url, className }) => {
  return (
    <div className={classNames('flex space-x-3', className)}>
      <FacebookShareButton url={url}>
        <FacebookLegacyIcon size={size} round={true} />
      </FacebookShareButton>
      <XShareButton url={url}>
        <XLegacyIcon size={size} round={true} />
      </XShareButton>
      <LineShareButton url={url}>
        <LineLegacyIcon size={size} round={true} />
      </LineShareButton>
      <TelegramShareButton url={url}>
        <TelegramLegacyIcon size={size} round={true} />
      </TelegramShareButton>
      <EmailShareButton url={url}>
        <EmailLegacyIcon size={size} round={true} />
      </EmailShareButton>
    </div>
  );
};

export default ShareButton;
