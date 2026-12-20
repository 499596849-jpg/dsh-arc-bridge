window.__ModuleLoader__.load({
  id: 'dsh-arc-bridge',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'dsh-arc-bridge'
    const HUB_BASE = 'http://127.0.0.1:4787/'
    const ZH = {
      'settings.label': '互通桥',
      'settings.title': '弧梦互通桥 · ArcDream Bridge',
      'settings.subtitle': '跨工作区、记忆中枢、数字中枢与人格锚点的自动互联层；零配置：自动发现 Hub 1.0.5+、共用记忆与人格卡。',
      'settings.openHub': '打开数字中枢',
      'settings.openMemory': '打开记忆区',
      'settings.bridge': '打开互通桥',
      'settings.tools': '工具：bridge_status / bridge_workspaces / bridge_route / bridge_search / bridge_recall / bridge_remember / bridge_read / bridge_open。',
      'settings.tip': '装好即用：中枢/记忆/人格卡都在本机自动探测；状态用 bridge_status 查看。中英双语界面随 DSH 语言切换。',
      'settings.pair': '配套：数字中枢 1.0.5+、通用聊天插件 2.1.0+、伪人插件 1.5.2+（DSH 0.3）。'
    }
    const EN = {
      'settings.label': 'Arc Bridge',
      'settings.title': 'ArcDream Bridge',
      'settings.subtitle': 'Automatic interop layer for workspaces, XINHU Hub, shared memory and the persona anchor. Zero config: auto-detects Hub 1.0.5+, shared memory and the persona card.',
      'settings.openHub': 'Open Digital Hub',
      'settings.openMemory': 'Open memory',
      'settings.bridge': 'Open bridge',
      'settings.tools': 'Tools: bridge_status / bridge_workspaces / bridge_route / bridge_search / bridge_recall / bridge_remember / bridge_read / bridge_open.',
      'settings.tip': 'Install and go: Hub, memory and persona are auto-detected locally; check status with bridge_status. UI follows the DSH language (Chinese / English).',
      'settings.pair': 'Works with Digital Hub 1.0.5+, General Chat plugin 2.1.0+ and the persona plugin 1.5.2+ (DSH 0.3).'
    }
    function openHub(mode) { try { window.open(HUB_BASE + '#' + (mode || ''), '_blank', 'noopener,noreferrer') } catch (error) {} }
    function BridgeIcon({ size = 20, active = false }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true, style: { display: 'block', color: active ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)' } },
        h('path', { d: 'M4 18h16M6 18V9m12 9V9M3 9h18M8 9V6a4 4 0 0 1 8 0v3', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }
    function SettingsPanel() {
      const t = SettingsPanel.translate
      const pageStyle = { minHeight: '100%', padding: '28px 28px 48px', color: 'var(--dsw-alias-label-primary)', fontFamily: 'var(--dsw-font-family, "Microsoft YaHei", system-ui, sans-serif)' }
      const wrapStyle = { maxWidth: 760, margin: '0 auto' }
      const cardStyle = { border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 12, background: 'var(--dsw-alias-bg-layer-1)', padding: '18px 18px 16px', marginTop: 14 }
      const subStyle = { margin: '8px 0 0', color: 'var(--dsw-alias-label-secondary)', fontSize: 12, lineHeight: 1.75 }
      const btn = { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 7, background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-brand-primary)', padding: '7px 11px', fontSize: 12, cursor: 'pointer' }
      const primary = { ...btn, background: 'var(--dsw-alias-brand-primary)', color: 'var(--dsw-alias-bg-base)', borderColor: 'transparent', fontWeight: 600 }
      return h('div', { style: pageStyle }, h('div', { style: wrapStyle },
        h('h1', { style: { margin: 0, fontSize: 22, letterSpacing: '.02em' } }, t('settings.title')),
        h('p', { style: subStyle }, t('settings.subtitle')),
        h('div', { style: cardStyle },
          h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' } },
            h('button', { type: 'button', style: primary, onClick: function () { openHub('') } }, t('settings.openHub')),
            h('button', { type: 'button', style: btn, onClick: function () { openHub('memory') } }, t('settings.openMemory')),
            h('button', { type: 'button', style: btn, onClick: function () { openHub('bridge') } }, t('settings.bridge'))
          ),
          h('p', { style: { ...subStyle, marginTop: 16 } }, t('settings.tools')),
          h('p', { style: { ...subStyle, marginTop: 8 } }, t('settings.tip')),
          h('p', { style: { ...subStyle, marginTop: 8 } }, t('settings.pair'))
        )
      ))
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        SettingsPanel.translate = ctx.locale.bind(NS)
        ctx.slots.inject('settings.section', function () {
          return ctx.slots.register({ name: 'settings.section', id: 'arc-bridge', order: 23, label: function () { return SettingsPanel.translate('settings.label') } }, SettingsPanel)
        })
        ctx.slots.inject('sidebar.panellist', function () {
          return ctx.slots.register({ name: 'sidebar.panellist', id: 'arc-bridge', order: 21, label: function () { return SettingsPanel.translate('settings.label') } }, BridgeIcon)
        })
      },
    }
  },
})
