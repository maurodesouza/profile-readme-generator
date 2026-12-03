'use client';

import { useTranslations } from 'next-intl';
import { observer } from 'mobx-react-lite';

import { Tooltip } from '#/components/atoms/tooltip';
import { string } from '#/utils/string';
import { EditableIcon } from '#/types';

type TechStyles = {
  height: number;
};

type Content = {
  icons: Record<string, EditableIcon>;
  styles: TechStyles;
};

type SectionStyles = {
  align: 'left' | 'center' | 'right';
  spacing: number;
};

type TechsSectionProps = {
  content: Content;
  styles: SectionStyles;
};

export const TechsSection = observer(function TechsSection(
  props: TechsSectionProps
) {
  const { content, styles: containerStyles } = props;
  const t = useTranslations('ui.alts');

  const { icons, styles } = content;
  const { height } = styles;

  return (
    <div
      className="flex flex-wrap"
      style={{
        justifyContent: containerStyles.align,
        gap: `${containerStyles.spacing}px`,
      }}
    >
      {Object.entries(icons).map(
        ([name, { currentProvider, providers, config }]) => {
          const provider = providers[currentProvider]!;

          const path = provider?.variants
            ? provider?.variants[
                (config[currentProvider]?.variant ?? 0) as number
              ]
            : provider.path;
          const badgeName = providers.shields?.path.match(
            /\/badge\/(.+?)-[\da-f]{3,8}(?:\?|$)/i
          )?.[1];
          const displayName =
            badgeName?.replace(/%20/g, ' ') ?? string.capitalize(name);

          return (
            <Tooltip
              key={name}
              content={displayName}
              className="bg-black text-white border-black"
            >
              <img
                style={{ height: `${height}px` }}
                alt={t('tech-logo', { name })}
                src={path}
              />
            </Tooltip>
          );
        }
      )}
    </div>
  );
});
