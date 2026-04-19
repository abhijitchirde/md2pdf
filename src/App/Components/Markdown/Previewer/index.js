import React, { Suspense, lazy } from 'react';
import styled from 'styled-components';
import Loading from './Loading';
import ErrorBoundary from './ErrorBoundary.js';
import 'github-markdown-css';
import { usePrintSettings } from '../../../Context/PrintSettingsContext';

const Wrapper = styled.div`
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  width: 100%;
  @media print {
    overflow-y: hidden;
  }
`;

const LazyPreview = lazy(() => import('./Preview.js'));

export default ({ source, children }) => {
  const { settings } = usePrintSettings();

  const dynamicStyles = `
    @page {
      margin-top: ${settings.marginTop}mm;
      margin-bottom: ${settings.marginBottom}mm;
      margin-left: ${settings.marginLeft}mm;
      margin-right: ${settings.marginRight}mm;
    }
    .markdown-body {
      font-size: ${settings.fontSize}px !important;
      color: ${settings.fontColor} !important;
      line-height: ${settings.lineHeight} !important;
    }
    .markdown-body p, .markdown-body li {
      line-height: ${settings.lineHeight} !important;
    }
    .markdown-body * {
      color: ${settings.fontColor} !important;
    }
    .markdown-body h1 { font-size: ${settings.h1FontSize}px !important; }
    .markdown-body h2 { font-size: ${settings.h2FontSize}px !important; }
    .markdown-body h3 { font-size: ${settings.h3FontSize}px !important; }
    .markdown-body h4 { font-size: ${settings.h4FontSize}px !important; }
  `;

  const wrapperStyle = {
    paddingTop: `${settings.marginTop}mm`,
    paddingBottom: `${settings.marginBottom}mm`,
    paddingLeft: `${settings.marginLeft}mm`,
    paddingRight: `${settings.marginRight}mm`,
  };

  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading duration={0.5} />}>
        <style>{dynamicStyles}</style>
        <Wrapper className="preview markdown-body" style={wrapperStyle}>
          <LazyPreview source={source}>{children}</LazyPreview>
        </Wrapper>
      </Suspense>
    </ErrorBoundary>
  );
};
