window.__ModuleLoader__.load({
  id: '@local/sidebar-workbench',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const PANEL_ID = 'sidebar-workbench';
    const NS = 'sidebar-workbench';
    const STORAGE_KEY = 'dsh.sidebar-workbench.scratchpad.v1';

    const dictionaries = {
      en: {
        'panel.label': 'Sidebar workbench',
        'page.title': 'Sidebar workbench',
        'page.subtitle': 'A small place to get back to what matters. Jump to a panel or leave a quick note.',
        'quick.title': 'Shortcuts',
        'action.conversation.title': 'Back to conversation',
        'action.conversation.description': 'Return to the current conversation and continue talking with the assistant.',
        'action.plugins.title': 'Open plugins',
        'action.plugins.description': 'Open the plugins page to enable, configure, or discover other plugins.',
        'notes.title': 'Scratchpad',
        'notes.description': 'Ideas, reminders, or anything you want to keep close. It saves automatically in this browser.',
        'notes.placeholder': 'Write something here...',
        'notes.saved': 'Saved',
        'notes.readError': 'Could not read the local note. Refresh to try again.',
        'notes.writeError': 'Could not save. Changes will be lost when you leave this page.',
        'notes.footer': 'Stored locally in this browser',
        'notes.count': '{count} characters',
      },
      zh: {
        'panel.label': '侧栏工作台',
        'page.title': '侧栏工作台',
        'page.subtitle': '一个随手可回的小站。快速切换面板，或记下此刻想到的事。',
        'quick.title': '快捷入口',
        'action.conversation.title': '回到对话',
        'action.conversation.description': '回到当前对话，继续和助手交流。',
        'action.plugins.title': '打开插件页面',
        'action.plugins.description': '进入插件页面，启用、配置或发现其他插件。',
        'notes.title': '随手记',
        'notes.description': '想法、提醒，或任何想留在手边的内容。它会自动保存在当前浏览器中。',
        'notes.placeholder': '在这里写点什么……',
        'notes.saved': '已保存',
        'notes.readError': '无法读取本地笔记，请刷新后重试',
        'notes.writeError': '无法写入浏览器存储，离开页面后本次修改会丢失',
        'notes.footer': '仅保存在当前浏览器',
        'notes.count': '共 {count} 个字符',
      },
    };

    const saveStateLabels = {
      saved: 'notes.saved',
      readError: 'notes.readError',
      writeError: 'notes.writeError',
    };

    const styles = `
.sw-root {
  display: flex;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  font-size: 14px;
  line-height: 1.6;
}
.sw-root * {
  box-sizing: border-box;
}
.sw-scroll {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  scrollbar-gutter: stable;
  --dsh-scrollbar-width: 9px;
  --dsh-scrollbar-thumb-border: 2px;
}
.sw-content {
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  max-width: calc(960px + 2 * clamp(24px, 4vw, 48px));
  min-height: 100%;
  margin: 0 auto;
  padding: calc(28px + var(--dsh-frame-top-clearance, 0px)) clamp(24px, 4vw, 48px) 48px;
}
.sw-hero {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
}
.sw-mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
}
.sw-heroText {
  min-width: 0;
}
.sw-title {
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 500;
  overflow-wrap: anywhere;
}
.sw-subtitle {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 22px;
}
.sw-sectionTitle {
  margin: 0 0 10px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
}
.sw-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}
.sw-action {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 16px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 12px;
  outline: none;
  background: var(--dsw-alias-bg-layer-1);
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s;
}
.sw-action:hover {
  border-color: var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
}
.sw-action:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.sw-actionIcon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}
.sw-actionText {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.sw-actionTitle {
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.sw-actionDescription {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 20px;
}
.sw-actionArrow {
  flex: none;
  margin-top: 2px;
  color: var(--dsw-alias-label-caption);
}
.sw-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}
.sw-cardHead {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.sw-cardTitle {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.sw-cardTitle label {
  cursor: pointer;
}
.sw-cardDescription {
  margin: 2px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 20px;
}
.sw-saveState {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  margin-top: 1px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 20px;
  max-width: 100%;
  white-space: normal;
}
.sw-saveState::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}
.sw-saveState[data-state='idle']::before {
  display: none;
}
.sw-saveState[data-state='error'] {
  color: var(--dsw-alias-state-error-primary);
}
.sw-saveState[data-state='error']::before {
  background: var(--dsw-alias-state-error-primary);
}
.sw-textarea {
  display: block;
  width: 100%;
  min-height: 180px;
  max-height: 420px;
  margin-top: 16px;
  padding: 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 10px;
  outline: none;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 24px;
  resize: vertical;
  transition: border-color 0.15s;
  --dsh-scrollbar-width: 9px;
  --dsh-scrollbar-thumb-border: 2px;
}
.sw-textarea:hover {
  border-color: var(--dsw-alias-border-l2);
}
.sw-textarea:focus {
  border-color: var(--dsw-alias-state-business-primary);
}
.sw-textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.sw-textarea::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
.sw-cardFoot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 16px;
  margin-top: 10px;
  color: var(--dsw-alias-label-caption);
  font-size: 12px;
  line-height: 20px;
}
@media (max-width: 767px) {
  .sw-content {
    padding-inline: 20px;
  }
  .sw-card {
    padding: 16px;
  }
}
@media (max-width: 420px) {
  .sw-actionArrow {
    display: none;
  }
  .sw-cardHead {
    flex-wrap: wrap;
    gap: 6px 16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sw-action,
  .sw-textarea {
    transition: none;
  }
}
@media (pointer: coarse) {
  .sw-textarea {
    font-size: 16px;
  }
}
`;

    function readStoredNotes() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        const text = stored || '';
        return {
          text,
          state: text === '' ? 'idle' : 'saved',
        };
      } catch {
        return { text: '', state: 'readError' };
      }
    }

    function NoteGlyph({ size }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 16 16',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          'aria-hidden': 'true',
          focusable: 'false',
          style: { display: 'block', flex: 'none' },
        },
        h('path', {
          d: 'M4.25 1.75h4.9L12.5 5v8.25a1 1 0 0 1-1 1h-7.25a1 1 0 0 1-1-1V2.75a1 1 0 0 1 1-1Z',
          stroke: 'currentColor',
          strokeWidth: '1.2',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M9 1.75V4.5a.5.5 0 0 0 .5.5h3M5.25 8h5.5M5.25 10.75h4',
          stroke: 'currentColor',
          strokeWidth: '1.2',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      );
    }

    function ChatGlyph({ size }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 20 20',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        h('path', {
          d: 'M4.5 4h11a1.5 1.5 0 0 1 1.5 1.5v6.25a1.5 1.5 0 0 1-1.5 1.5H9.4l-3.15 2.35a.4.4 0 0 1-.65-.32V13.25h-1.1A1.5 1.5 0 0 1 3 11.75V5.5A1.5 1.5 0 0 1 4.5 4Z',
          stroke: 'currentColor',
          strokeWidth: '1.3',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M6.5 7.25h7M6.5 9.75h4.5',
          stroke: 'currentColor',
          strokeWidth: '1.3',
          strokeLinecap: 'round',
        }),
      );
    }

    function PluginsGlyph({ size }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 20 20',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        h('path', {
          d: 'M7.5 3.25v3M12.5 3.25v3',
          stroke: 'currentColor',
          strokeWidth: '1.3',
          strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M6.25 6.25h7.5a2 2 0 0 1 2 2v4a3.75 3.75 0 0 1-3.75 3.75h-4a3.75 3.75 0 0 1-3.75-3.75v-4a2 2 0 0 1 2-2Z',
          stroke: 'currentColor',
          strokeWidth: '1.3',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M7.5 10.25h5M10 7.75v5',
          stroke: 'currentColor',
          strokeWidth: '1.3',
          strokeLinecap: 'round',
        }),
      );
    }

    function ArrowGlyph() {
      return h(
        'svg',
        {
          className: 'sw-actionArrow',
          width: 16,
          height: 16,
          viewBox: '0 0 16 16',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          'aria-hidden': 'true',
          focusable: 'false',
        },
        h('path', {
          d: 'M6 3.5 10.5 8 6 12.5',
          stroke: 'currentColor',
          strokeWidth: '1.3',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      );
    }

    function PanelIcon({ size }) {
      return h(NoteGlyph, { size: typeof size === 'number' ? size : 16 });
    }

    function useLocaleChanges(locale) {
      React.useSyncExternalStore(
        (onChange) => locale.subscribe(onChange),
        () => locale.getSnapshot(),
        () => locale.getSnapshot(),
      );
    }

    function WorkbenchPage({ layout }) {
      useLocaleChanges(layout.locale);
      const t = layout.locale.bind(NS);
      const [initialNotes] = React.useState(readStoredNotes);
      const [notes, setNotes] = React.useState(initialNotes.text);
      const [saveState, setSaveState] = React.useState(initialNotes.state);

      const updateNotes = (event) => {
        const value = event.target.value;
        setNotes(value);
        try {
          window.localStorage.setItem(STORAGE_KEY, value);
          setSaveState(value === '' ? 'idle' : 'saved');
        } catch {
          setSaveState('writeError');
        }
      };

      const statusLabel = saveStateLabels[saveState] ? t(saveStateLabels[saveState]) : '';
      const statusTone = saveState === 'readError' || saveState === 'writeError'
        ? 'error'
        : saveState === 'saved' ? 'saved' : 'idle';

      const go = (panelId) => {
        layout.selectPanel(panelId);
      };

      const actionClass = 'sw-action';
      const actionContent = (title, description, glyph) => [
        h('span', { className: 'sw-actionIcon', 'aria-hidden': 'true', key: 'icon' }, h(glyph, { size: 20 })),
        h(
          'span',
          { className: 'sw-actionText', key: 'text' },
          h('span', { className: 'sw-actionTitle' }, title),
          h('span', { className: 'sw-actionDescription' }, description),
        ),
        h(ArrowGlyph, { key: 'arrow' }),
      ];

      return h(
        'div',
        { className: 'sw-root' },
        h('style', null, styles),
        h(
          'div',
          { className: 'sw-scroll' },
          h(
            'div',
            { className: 'sw-content' },
            h(
              'header',
              { className: 'sw-hero' },
              h('span', { className: 'sw-mark', 'aria-hidden': 'true' }, h(NoteGlyph, { size: 24 })),
              h(
                'div',
                { className: 'sw-heroText' },
                h('h1', { className: 'sw-title' }, t('page.title')),
                h('p', { className: 'sw-subtitle' }, t('page.subtitle')),
              ),
            ),
            h(
              'section',
              { 'aria-labelledby': 'sw-quick-title' },
              h('h2', { className: 'sw-sectionTitle', id: 'sw-quick-title' }, t('quick.title')),
              h(
                'div',
                { className: 'sw-actions' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: actionClass,
                    onClick: () => go(null),
                  },
                  actionContent(t('action.conversation.title'), t('action.conversation.description'), ChatGlyph),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: actionClass,
                    onClick: () => go('plugins'),
                  },
                  actionContent(t('action.plugins.title'), t('action.plugins.description'), PluginsGlyph),
                ),
              ),
            ),
            h(
              'section',
              { className: 'sw-card', 'aria-labelledby': 'sw-notes-title' },
              h(
                'div',
                { className: 'sw-cardHead' },
                h(
                  'div',
                  null,
                  h(
                    'h2',
                    { className: 'sw-cardTitle', id: 'sw-notes-title' },
                    h('label', { htmlFor: 'sw-notes' }, t('notes.title')),
                  ),
                  h('p', { className: 'sw-cardDescription', id: 'sw-notes-description' }, t('notes.description')),
                ),
                h(
                  'span',
                  {
                    className: 'sw-saveState',
                    'data-state': statusTone,
                    'aria-live': 'polite',
                    role: 'status',
                  },
                  statusLabel,
                ),
              ),
              h(
                'textarea',
                {
                  id: 'sw-notes',
                  className: 'sw-textarea',
                  value: notes,
                  placeholder: t('notes.placeholder'),
                  'aria-describedby': 'sw-notes-description',
                  readOnly: saveState === 'readError',
                  spellCheck: true,
                  onChange: updateNotes,
                },
              ),
              h(
                'div',
                { className: 'sw-cardFoot' },
                h('span', null, t('notes.footer')),
                h('span', null, t('notes.count', { count: Array.from(notes).length })),
              ),
            ),
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'layout', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          const disposeEnglish = ctx.locale.register(NS, 'en', dictionaries.en);
          const disposeChinese = ctx.locale.register(NS, 'zh', dictionaries.zh);
          return () => {
            disposeChinese();
            disposeEnglish();
          };
        });

        const t = ctx.locale.bind(NS);
        const layout = {
          selectPanel: (id) => ctx.layout.selectPanel(id),
          locale: ctx.locale,
        };

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            { name: 'sidebar.panellist', id: PANEL_ID, order: 30, label: () => t('panel.label') },
            PanelIcon,
          ),
        );

        ctx.slots.inject('main', () =>
          ctx.slots.register(
            { name: 'main', key: PANEL_ID },
            () => h(WorkbenchPage, { layout }),
          ),
        );
      },
    };
  },
});
