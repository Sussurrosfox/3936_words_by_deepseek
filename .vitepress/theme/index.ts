import DefaultTheme from 'vitepress/theme'
import RandomWord from './components/RandomWord.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('RandomWord', RandomWord)
  }
}