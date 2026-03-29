import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '词汇学习',
  description: '英语词汇学习笔记',
  lang: 'zh-CN',

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '随机单词', link: '/random' }
    ],

    sidebar: false,

    search: {
      provider: 'local'
    },

    outline: {
      label: '目录',
      level: [2, 3]
    },

    docFooter: {
      prev: '上一个',
      next: '下一个'
    },

    footer: {
      message: '词汇学习笔记',
      copyright: 'Copyright © 2024'
    }
  },

  markdown: {
    lineNumbers: false
  },

  vite: {
    build: {
      chunkSizeWarningLimit: 2000
    }
  }
})