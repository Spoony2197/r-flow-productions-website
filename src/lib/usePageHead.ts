import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageSeo } from '../data/seo';
import { getHeadTags } from './head';

/** Keeps the title and head tags right when someone moves between pages in the app. */
export const usePageHead = (): void => {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = getPageSeo(pathname).title;
    getHeadTags(pathname).forEach(({ tag, key: [attribute, name], valueAttribute, value }) => {
      const existing = document.head.querySelector(`${tag}[${attribute}="${name}"]`);
      const element = existing ?? document.head.appendChild(document.createElement(tag));
      element.setAttribute(attribute, name);
      element.setAttribute(valueAttribute, value);
    });
  }, [pathname]);
};
