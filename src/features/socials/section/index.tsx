'use client';

import { useTranslations } from 'next-intl';

import { url } from '#/utils/url';
import { observer } from 'mobx-react-lite';
import type { ReactNode } from 'react';

import { Tooltip } from '#/components/atoms/tooltip';

type SocialStyles = {
  type: 'icon' | 'badge';
  style: string;
  height?: number;
};

type SectionStyles = {
  align: 'left' | 'center' | 'right';
  spacing: number;
};

type SocialIcon = {
  icon: string;
  link: string;
};

type SocialBadge = Record<string, string>;

type Social = SocialIcon | SocialBadge;

type Content = {
  socials: Record<string, Social>;
  styles: SocialStyles;
};

type SocialSectionProps = {
  content: Content;
  styles: SectionStyles;
};

export const SocialsSection = observer(function SocialsSection(
  props: SocialSectionProps
) {
  const { content, styles: containerStyles } = props;
  const t = useTranslations('ui.alts');

  const { socials, styles } = content;
  const { type, style, height } = styles;

  const fixSpacing = type === 'badge' ? 5 : containerStyles.spacing;

  return (
    <div
      className="flex flex-wrap"
      style={{ justifyContent: containerStyles.align, gap: `${fixSpacing}px` }}
    >
      {Object.entries(socials).map(([social, { link, ...rest }]) => {
        const props = { ...rest, style };
        const displayName = 'message' in rest ? rest.message : social;

        const Wrapper = link
          ? 'a'
          : ({
              children,
            }: {
              children: ReactNode;
              href?: string;
              target?: string;
            }) => <>{children}</>;

        return (
          <Wrapper href={link} key={social} target="_blank">
            <Tooltip
              content={displayName}
              className="bg-black text-white border-black"
            >
              <img
                style={{ height: `${height}px` }}
                alt={t('social-logo', { social })}
                src={url.getSocialImg(type, social, props)}
              />
            </Tooltip>
          </Wrapper>
        );
      })}
    </div>
  );
});
