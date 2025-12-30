// 轮播图功能
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

// 显示指定幻灯片
function showSlide(index) {
    // 移除所有活动状态
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // 设置当前幻灯片
    currentSlide = index;
    if (currentSlide >= totalSlides) currentSlide = 0;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// 下一张
function nextSlide() {
    showSlide(currentSlide + 1);
}

// 上一张
function prevSlide() {
    showSlide(currentSlide - 1);
}

// 初始化轮播
document.addEventListener('DOMContentLoaded', () => {
    // 自动轮播
    setInterval(nextSlide, 5000);
    
    // 左右按钮事件
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // 圆点导航事件
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });
    
    // 品牌分类点击事件
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            alert(`您选择了 ${this.querySelector('h3').textContent} 分类！`);
            // 这里可以添加跳转到分类页面的逻辑
        });
    });
    
    // 购物车功能
    let cartCount = 0;
    const cartButtons = document.querySelectorAll('.btn-add-cart');
    const cartBtn = document.querySelector('.btn-cart');
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartCount++;
            if (cartBtn) {
                cartBtn.textContent = `购物车 (${cartCount})`;
            }
            
            // 添加动画效果
            this.textContent = '已添加 ✓';
            this.style.background = '#4ecdc4';
            
            setTimeout(() => {
                this.textContent = '加入购物车';
                this.style.background = '';
            }, 1500);
        });
    });
    
    // 会员开通按钮事件
    const membershipButtons = document.querySelectorAll('.btn-membership');
    membershipButtons.forEach(button => {
        button.addEventListener('click', function() {
            const level = this.closest('.membership-card').querySelector('.membership-level').textContent;
            alert(`感谢您选择 ${level}！\n功能开发中，敬请期待...`);
        });
    });
    
    // 登录按钮事件
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('登录功能开发中...');
        });
    }
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // 添加滚动动画效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.category-card, .product-card, .membership-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// 添加鼠标悬停效果增强
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

