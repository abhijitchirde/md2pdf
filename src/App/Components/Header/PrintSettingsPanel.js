import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import styled from 'styled-components';
import { usePrintSettings } from '../../Context/PrintSettingsContext';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Modal = styled.div`
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
  padding: 24px 28px;
  min-width: 320px;
  position: relative;

  h2 {
    margin: 0 0 16px;
    font-size: 16px;
    font-weight: 600;
    color: #222;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 10px 16px;
  align-items: center;

  label {
    font-size: 13px;
    color: #444;
    white-space: nowrap;
  }

  input[type='number'] {
    width: 100%;
    padding: 5px 8px;
    border: 1px solid #ccc;
    border-radius: 3px;
    font-size: 13px;
  }

  input[type='color'] {
    width: 100%;
    height: 30px;
    padding: 1px 3px;
    border: 1px solid #ccc;
    border-radius: 3px;
    cursor: pointer;
  }
`;

const SectionTitle = styled.div`
  grid-column: 1 / -1;
  font-size: 11px;
  font-weight: bold;
  text-transform: uppercase;
  color: #999;
  margin-top: 8px;
  border-bottom: 1px solid #eee;
  padding-bottom: 4px;

  &:first-child {
    margin-top: 0;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 14px;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #666;
  line-height: 1;
  padding: 2px 6px;
  border-radius: 3px;
  &:hover {
    background: #f0f0f0;
  }
`;


const PrintSettingsPanel = () => {
  const { settings, setSettings } = usePrintSettings();
  const [open, setOpen] = useState(false);

  const update = (key, value) =>
    setSettings(prev => ({ ...prev, [key]: value }));

  const modal = open
    ? ReactDOM.createPortal(
        <Overlay onClick={() => setOpen(false)}>
          <Modal onClick={e => e.stopPropagation()}>
            <h2>⚙ Page Settings</h2>
            <CloseButton onClick={() => setOpen(false)}>✕</CloseButton>
            <Grid>
              <SectionTitle>Typography</SectionTitle>
              <label>Body Font Size (px)</label>
              <input
                type="number"
                min="8"
                max="72"
                value={settings.fontSize}
                onChange={e => update('fontSize', Number(e.target.value))}
              />
              <label>Font Color</label>
              <input
                type="color"
                value={settings.fontColor}
                onChange={e => update('fontColor', e.target.value)}
              />
              <label>Line Spacing</label>
              <input
                type="number"
                min="1"
                max="3"
                step="0.1"
                value={settings.lineHeight}
                onChange={e => update('lineHeight', Number(e.target.value))}
              />

              <SectionTitle>Heading Sizes (px)</SectionTitle>
              <label>H1</label>
              <input
                type="number"
                min="8"
                max="120"
                value={settings.h1FontSize}
                onChange={e => update('h1FontSize', Number(e.target.value))}
              />
              <label>H2</label>
              <input
                type="number"
                min="8"
                max="120"
                value={settings.h2FontSize}
                onChange={e => update('h2FontSize', Number(e.target.value))}
              />
              <label>H3</label>
              <input
                type="number"
                min="8"
                max="120"
                value={settings.h3FontSize}
                onChange={e => update('h3FontSize', Number(e.target.value))}
              />
              <label>H4</label>
              <input
                type="number"
                min="8"
                max="120"
                value={settings.h4FontSize}
                onChange={e => update('h4FontSize', Number(e.target.value))}
              />

              <SectionTitle>Margins (mm)</SectionTitle>
              <label>Top</label>
              <input
                type="number"
                min="0"
                max="100"
                value={settings.marginTop}
                onChange={e => update('marginTop', Number(e.target.value))}
              />
              <label>Bottom</label>
              <input
                type="number"
                min="0"
                max="100"
                value={settings.marginBottom}
                onChange={e => update('marginBottom', Number(e.target.value))}
              />
              <label>Left</label>
              <input
                type="number"
                min="0"
                max="100"
                value={settings.marginLeft}
                onChange={e => update('marginLeft', Number(e.target.value))}
              />
              <label>Right</label>
              <input
                type="number"
                min="0"
                max="100"
                value={settings.marginRight}
                onChange={e => update('marginRight', Number(e.target.value))}
              />
            </Grid>
          </Modal>
        </Overlay>,
        document.body
      )
    : null;

  return (
    <>
      <p className="button" onClick={() => setOpen(true)}>
        <span role="img" aria-label="settings">⚙️</span>
        <span>Settings</span>
      </p>
      {modal}
    </>
  );
};

export default PrintSettingsPanel;
