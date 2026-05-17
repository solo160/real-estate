import './style.css'
import { createIcons, Menu, ArrowRight, Home, Building, Key, TrendingUp, MapPin, Phone, Mail, ChevronRight, Star, Shield, DollarSign, PenTool, PieChart } from 'lucide'

// Initialize Lucide Icons
createIcons({
  icons: {
    Menu,
    ArrowRight,
    Home,
    Building,
    Key,
    TrendingUp,
    MapPin,
    Phone,
    Mail,
    ChevronRight,
    Star,
    Shield,
    DollarSign,
    PenTool,
    PieChart
  }
})

// Navbar Scroll Effect
const navbar = document.getElementById('navbar')
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled')
  } else {
    navbar.classList.remove('scrolled')
  }
})

// Parallax Hero Effect
const heroBg = document.querySelector('.hero-bg')
window.addEventListener('scroll', () => {
  if (heroBg) {
    const scrollPos = window.scrollY
    heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`
  }
})

// Intersection Observer for Fade-up animations
const fadeUpElements = document.querySelectorAll('.fade-up')
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
}

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

fadeUpElements.forEach(el => observer.observe(el))
