document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const toggle = document.querySelector('[data-menu-toggle]')
    const menu = document.querySelector('[data-mobile-menu]')
    const menuIcon = document.querySelector('[data-menu-icon]')
    const closeIcon = document.querySelector('[data-close-icon]')
    const links = document.querySelectorAll('[data-mobile-link]')

    if (toggle && menu) {
        const toggleMenu = () => {
            menu.classList.toggle('hidden')
            menuIcon.classList.toggle('hidden')
            closeIcon.classList.toggle('hidden')
        }

        toggle.addEventListener('click', toggleMenu)

        links.forEach(link => {
            link.addEventListener('click', () => {
                if (!menu.classList.contains('hidden')) {
                    toggleMenu()
                }
            })
        })
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href')
            if (href === '#') return

            const target = document.querySelector(href)
            if (target) {
                e.preventDefault()
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                })
            }
        })
    })

    // Contact form handling
    const contactForm = document.getElementById('contact-form')
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault()

            // Get form data
            const formData = new FormData(this)
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                message: formData.get('message')
            }

            // Log the data (in production, you'd send this to your backend)
            console.log('Form submitted:', data)

            // Show success message (you can customize this)
            alert('Thank you for your message! We will get back to you within 24 hours.')

            // Reset the form
            this.reset()
        })
    }

    // Hero Carousel
    const heroCarousel = document.querySelector('[data-hero-carousel]')
    if (heroCarousel) {
        const slides = document.querySelectorAll('[data-slide]')
        const indicators = document.querySelectorAll('[data-hero-indicator]')
        const prevBtn = document.querySelector('[data-hero-prev]')
        const nextBtn = document.querySelector('[data-hero-next]')
        const titleEl = document.querySelector('[data-hero-title]')
        const subtitleEl = document.querySelector('[data-hero-subtitle]')
        const descriptionEl = document.querySelector('[data-hero-description]')

        const heroSlides = [
            {
                title: 'Discover the Real East Java',
                subtitle: 'Through Local Eyes',
                description: 'Experience authentic cultural immersion and breathtaking adventures in Indonesia\'s most culturally rich province'
            },
            {
                title: 'Where Authentic Culture',
                subtitle: 'Meets Unforgettable Adventure',
                description: 'Journey beyond ordinary tourism to experience the genuine warmth, traditions, and stories of East Java'
            },
            {
                title: 'Your Gateway to Genuine',
                subtitle: 'Indonesian Experiences',
                description: 'Connect with local communities and discover hidden gems that transform ordinary trips into extraordinary cultural exchanges'
            }
        ]

        let currentSlide = 0
        const totalSlides = slides.length
        let autoPlayTimer = null
        let isUpdating = false

        const updateSlide = (index) => {
            // Prevent multiple simultaneous updates
            if (isUpdating) return
            isUpdating = true

            // Update slides
            slides.forEach((slide, i) => {
                slide.classList.toggle('opacity-100', i === index)
                slide.classList.toggle('opacity-0', i !== index)
            })

            // Update indicators
            indicators.forEach((indicator, i) => {
                indicator.classList.toggle('bg-accent', i === index)
                indicator.classList.toggle('bg-white/40', i !== index)
            })

            // Update content with fade effect
            const contentContainer = titleEl?.closest('.animate-fade-in')
            if (contentContainer) {
                contentContainer.style.opacity = '0'
                setTimeout(() => {
                    if (titleEl) titleEl.textContent = heroSlides[index].title
                    if (subtitleEl) subtitleEl.textContent = heroSlides[index].subtitle
                    if (descriptionEl) descriptionEl.textContent = heroSlides[index].description
                    contentContainer.style.opacity = '1'
                    isUpdating = false
                }, 300)
            } else {
                isUpdating = false
            }
        }

        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % totalSlides
            updateSlide(currentSlide)
        }

        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides
            updateSlide(currentSlide)
        }

        const goToSlide = (index) => {
            if (index === currentSlide) return
            currentSlide = index
            updateSlide(currentSlide)
            resetAutoPlay()
        }

        const startAutoPlay = () => {
            // Clear any existing timer first
            if (autoPlayTimer) {
                clearInterval(autoPlayTimer)
            }
            autoPlayTimer = setInterval(nextSlide, 3000)
        }

        const stopAutoPlay = () => {
            if (autoPlayTimer) {
                clearInterval(autoPlayTimer)
                autoPlayTimer = null
            }
        }

        const resetAutoPlay = () => {
            stopAutoPlay()
            startAutoPlay()
        }

        // Event listeners
        prevBtn?.addEventListener('click', () => {
            if (!isUpdating) {
                prevSlide()
                resetAutoPlay()
            }
        })

        nextBtn?.addEventListener('click', () => {
            if (!isUpdating) {
                nextSlide()
                resetAutoPlay()
            }
        })

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => goToSlide(index))
        })

        // Pause on hover
        heroCarousel.addEventListener('mouseenter', () => {
            stopAutoPlay()
        })

        heroCarousel.addEventListener('mouseleave', () => {
            startAutoPlay()
        })

        // Initialize first slide content, then start autoplay
        isUpdating = true
        if (titleEl) {
            titleEl.textContent = heroSlides[0].title
        }
        if (subtitleEl) {
            subtitleEl.textContent = heroSlides[0].subtitle
        }
        if (descriptionEl) {
            descriptionEl.textContent = heroSlides[0].description
        }
        isUpdating = false

        // Start autoplay
        startAutoPlay()
    }

    // Testimonials Carousel
    const testimonialsCarousel = document.querySelector('[data-testimonials-carousel]')
    if (testimonialsCarousel) {
        const track = testimonialsCarousel.querySelector('[data-testimonials-track]')
        const slides = track?.children || []
        const indicators = testimonialsCarousel.querySelectorAll('[data-testimonials-indicator]')
        const prevBtn = testimonialsCarousel.querySelector('[data-testimonials-prev]')
        const nextBtn = testimonialsCarousel.querySelector('[data-testimonials-next]')

        let currentIndex = 0
        const totalSlides = slides.length
        let autoPlayTimer = null

        const updateSlide = (index) => {
            // Update track position
            if (track) {
                track.style.transform = `translateX(-${index * 100}%)`
            }

            // Update indicators
            indicators.forEach((indicator, i) => {
                indicator.classList.toggle('bg-primary', i === index)
                indicator.classList.toggle('bg-primary/40', i !== index)
            })
        }

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % totalSlides
            updateSlide(currentIndex)
        }

        const prevSlide = () => {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides
            updateSlide(currentIndex)
        }

        const goToSlide = (index) => {
            currentIndex = index
            updateSlide(currentIndex)
            resetAutoPlay()
        }

        const startAutoPlay = () => {
            if (autoPlayTimer) {
                clearInterval(autoPlayTimer)
            }
            autoPlayTimer = setInterval(nextSlide, 3000)
        }

        const stopAutoPlay = () => {
            if (autoPlayTimer) {
                clearInterval(autoPlayTimer)
                autoPlayTimer = null
            }
        }

        const resetAutoPlay = () => {
            stopAutoPlay()
            startAutoPlay()
        }

        // Event listeners
        prevBtn?.addEventListener('click', () => {
            prevSlide()
            resetAutoPlay()
        })

        nextBtn?.addEventListener('click', () => {
            nextSlide()
            resetAutoPlay()
        })

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => goToSlide(index))
        })

        // Pause on hover
        testimonialsCarousel.addEventListener('mouseenter', () => {
            stopAutoPlay()
        })

        testimonialsCarousel.addEventListener('mouseleave', () => {
            startAutoPlay()
        })

        // Start autoplay
        startAutoPlay()
    }
})
