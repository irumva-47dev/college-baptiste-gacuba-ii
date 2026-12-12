import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/home.vue'
import About from '../views/about.vue'
import Services from '../views/services.vue'
import Gallery from '../views/gallery.vue'
import Contact from '../views/contact.vue'
import SchoolInfo from '../views/schoolInfo.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/services', component: Services },
  { path: '/gallery', component: Gallery },
  { path: '/contact', component: Contact },
  { path: '/announcements', component: SchoolInfo, meta: { type: 'announcements' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router