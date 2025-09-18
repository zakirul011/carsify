(function ($) {
	"use strict";

	/*=========================
	PRELOADER JS
	===========================*/
	$(window).on('load', function (event) {
		$('.preloader').delay(500).fadeOut(500);
	});

	/*=========================
	brand-slider
	===========================*/
	$('.brand-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: true,
		arrows: false,
	});

	
	/*=========================
	advice-slider
	===========================*/
	$(".advice-slider").on(
		"init reInit afterChange",
		function (event, slick, currentSlide, nextSlide) {
		  var i = (currentSlide ? currentSlide : 0) + 1;
		  $(".advice-area .slider-counter").html(
			i + " of " + slick.slideCount
		  );
		}
	);
	$(".advice-slider").slick({
	slidesToShow: 1,
	slidesToScroll: 1,
	dots: false,
	arrows: true,
	infinite: false,
	appendArrows: ".advice-area .slider-nav",
	prevArrow:
		'.advice-area .slick-prev',
	nextArrow:
		'.advice-area .slick-next',
	});
	
	/*=========================
	shop-slider-navs
	===========================*/
	$(".shop-slider-navs").slick({
		slidesToShow: 7,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		infinite: true,
		asNavFor: '.shop-slider',
		focusOnSelect: true,
		centerMode: true,
		centerPadding: '0px',
		prevArrow:
			'<button type="button" class="slick-prev"><i class="far fa-angle-left"></i></button>',
		nextArrow:
			'<button type="button" class="slick-next"><i class="far fa-angle-right"></i></button>',

		responsive: [
			{
			breakpoint: 1200,
			settings: {
				slidesToShow: 7,
			},
			},
			{
			breakpoint: 991,
			settings: {
				slidesToShow: 7,
			},
			},
			{
			breakpoint: 767,
			settings: {
				slidesToShow: 5,
			},
			},
			{
			breakpoint: 480,
			settings: {
				slidesToShow: 5,
			},
			},
		],
	});
	
	$(".shop-slider").slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: false,
		arrows: false,
		asNavFor: '.shop-slider-navs',
		fade: true,
	});

	/*=========================
	customer-slider Mobile
	===========================*/
	

	//mobile dot indicator for more item animation
	$(".dot-indicator").on(
		"init reInit afterChange",
		function (event, slick, currentSlide, nextSlide) {
		  var i = (currentSlide ? currentSlide : 0) + 1;
		  if (i != 1) {
			this.classList.add('hidden')
		  }else{
			this.classList.remove('hidden')
		  }
		}
	);


	$(".customer-slider").on(
		"init reInit afterChange",
		function (event, slick, currentSlide, nextSlide) {
		  var i = (currentSlide ? currentSlide : 0) + 1;
		  $(".customer-area .slider-counter").html(
			i + " of " + slick.slideCount
		  );
		}
	);
	$(window).on('load resize orientationchange', function() {
		$('.customer-slider').each(function(){
			var $carousel = $(this);
			if ($(window).width() > 767) {
				if ($carousel.hasClass('slick-initialized')) {
					$carousel.slick('unslick');
				}
			}
			else{
				if (!$carousel.hasClass('slick-initialized')) {
					$carousel.slick({
						slidesToShow: 1,
						slidesToScroll: 1,
						dots: false,
						arrows: true,
						mobileFirst: true,
						infinite: false,
						appendArrows: ".customer-area .slider-nav",
						prevArrow:
							'.customer-area .slick-prev',
						nextArrow:
							'.customer-area .slick-next',
					});
				}
			}
		});
	});

	/*=========================
	key-slider Mobile
	===========================*/
	$(window).on('load resize orientationchange', function() {
		$('.key-slider').each(function(){
			var $carousel = $(this);
			if ($(window).width() > 767) {
				if ($carousel.hasClass('slick-initialized')) {
					$carousel.slick('unslick');
				}
			}
			else{
				if (!$carousel.hasClass('slick-initialized')) {
					$carousel.slick({
						slidesToShow: 1,
						slidesToScroll: 1,
						dots: false,
						arrows: false,
						mobileFirst: true,
						infinite: false,
					});
					applyLergestheight(document.querySelectorAll('.key-slider .slick-slide'))
				}
			}
		});
	});


	// shop description mobile popup	
	const shopDes = document.querySelectorAll('.shop-descrip, .footer-menu')
	shopDes.forEach(wrap => {
		let btn = wrap.querySelector('.close')
		btn.addEventListener('click', ()=>{
			wrap.classList.toggle('active')
		})
	});


	// custom tab
	tabFunc(document.querySelectorAll('.shop-link li'), document.querySelectorAll('.shop-tab'))

	function tabFunc(tabLinks, tabs) {
		tabLinks.forEach((link, index) => {
			link.addEventListener('click', ()=>{
				for (let i = 0; i < tabLinks.length; i++) {
					tabLinks[i].classList.remove('active')
					tabs[i].classList.remove('active')
				}
				link.classList.add('active')
				tabs[index].classList.add('active')
			})
		});
	}


	/*=========================
	magnificPopup image JS
	===========================*/
	$('.video-btn').magnificPopup({
		type: 'iframe'
	});
	$('.pop-img-btn').magnificPopup({
		type: 'image'
	});
	$('.gallery-item a').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true,
		}
	});


	// mobile menu
	const bars = document.querySelectorAll('.bar')
	bars.forEach(bar => {
		let menu = document.querySelector('.mainmenu')
		bar.addEventListener('click', ()=>{
			bar.classList.toggle('active')
			menu.classList.toggle('active')
		})
	});


	// applyLergestheight
	window.addEventListener('load',()=>{
		applyLergestheight(document.querySelectorAll('.key-item h4'))
		applyLergestheight(document.querySelectorAll('.key-item h5'))
		applyLergestheight(document.querySelectorAll('.key-item h5'))
	})
	window.addEventListener('resize',()=>{
		applyLergestheight(document.querySelectorAll('.key-item h4'))
		applyLergestheight(document.querySelectorAll('.key-item h5'))
	})
	function applyLergestheight(items) {
		const itemheight = []
		items.forEach(item => {
			item.style.height = 'auto'
			itemheight.push(item.clientHeight)
		});
		items.forEach(item => {
			item.style.height = Math.max.apply(null, itemheight) + 'px'
		});

	}

  // sticky
  const headerArea = document.querySelectorAll('.header-area')
  function headerAction() {
	headerArea.forEach(wrap => {
	  let headerHolder = document.querySelector('.header-holder')
	  headerHolder.style.height = wrap.getBoundingClientRect().height + 'px'
	});
  }
  window.addEventListener('load', ()=>{headerAction()})
  window.addEventListener('resize', ()=>{headerAction()})

  headerArea.forEach(wrap => {	
	let lastScroll = 0;
	window.addEventListener("scroll", () => {
	  const currentScroll = window.pageYOffset;
	  if (currentScroll > lastScroll) {
		wrap.classList.remove('sticky')
	  } else if (currentScroll < lastScroll) {
		wrap.classList.add('sticky')
	  }
	  if (currentScroll <= 500) {
		wrap.classList.add('sticky')
	  }
	  lastScroll = currentScroll;
	});
	$.fn.scrollEnd = function(callback, timeout) {          
		$(this).on('scroll', function(){
		var $this = $(this);
		if ($this.data('scrollTimeout')) {
			clearTimeout($this.data('scrollTimeout'));
		}
		$this.data('scrollTimeout', setTimeout(callback,timeout));
		});
	};
	$(window).scrollEnd(function(){
		wrap.classList.add('sticky')
	}, 1000);
  });



  
	/*=========================
	SCROLL-UP JS
	===========================*/
	$.scrollUp({
		scrollName: 'scrollUp', // Element ID
		topDistance: '300', // Distance from top before showing element (px)
		topSpeed: 300, // Speed back to top (ms)
		animation: 'fade', // Fade, slide, none
		animationInSpeed: 200, // Animation in speed (ms)
		animationOutSpeed: 200, // Animation out speed (ms)
		scrollText: '<i class="far fa-angle-up"></i>', // Text for element
		activeOverlay: false, // Set CSS color to display scrollUp active point, e.g '#00FFFF'
	});

	//input-number style 
	(function() {

		window.inputNumber = function(el) {
		
			var min = el.attr('min') || false;
			var max = el.attr('max') || false;
		
			var els = {};
		
			els.dec = el.prev();
			els.inc = el.next();
		
			el.each(function() {
				init($(this));
			});
		
			function init(el) {
		
				els.dec.on('click', decrement);
				els.inc.on('click', increment);
		
				function decrement() {
					var value = el[0].value;
					value--;
					if(!min || value >= min) {
						el[0].value = value;
					}
				}
		
				function increment() {
					var value = el[0].value;
					value++;
					if(!max || value <= max) {
						el[0].value = value++;
					}
				}
			}
		}
	})();
	
	inputNumber($('.input-number'));


// LAZY LOADING IMAGES
function lazyload () {
	var lazyloadImages = document.querySelectorAll(".lazy");   
    var scrollTop = window.pageYOffset;
    lazyloadImages.forEach(function(el) {
        if(el.getBoundingClientRect().top <= (window.innerHeight + scrollTop)) {
			if (el.tagName === 'VIDEO') {
				var child = el.children[0]				
				child.src = child.dataset.src;
				el.classList.remove('lazy');
				el.load()
			}else{	
				el.src = el.dataset.src;
				el.classList.remove('lazy');
			}
        }
    });
    if(lazyloadImages.length == 0) { 
        document.removeEventListener("scroll", lazyload);
        window.addEventListener("load", lazyload);
        window.removeEventListener("resize", lazyload);
        window.removeEventListener("orientationChange", lazyload);
    }

	$('.slick-initialized').slick('setPosition')
}
document.addEventListener("scroll", lazyload);
window.addEventListener("load", lazyload);
window.addEventListener("resize", lazyload);
window.addEventListener("orientationChange", lazyload);


function doubleAction() {	
	// sticky menu 
	if (window.matchMedia("(min-width: 1200px)").matches) {
		if (document.querySelector('.stickMenu')) {      
			let header = document.querySelector(".header-area")
			let stickMenu = document.querySelector(".stickMenu");
			let wrapper = document.querySelector(".article-details");
			// postion fixed
			let pt = parseInt(window.getComputedStyle(wrapper).paddingTop)
			let height = stickMenu.clientHeight
			stickMenu.style.top =  pt + 'px';
			window.addEventListener('scroll', ()=>{
				let top = wrapper.getBoundingClientRect().top;
				let wrapHeight = wrapper.getBoundingClientRect().height;
				let headerHeight = header.clientHeight + 15
				let scrollHeight = wrapHeight - height - headerHeight;
				if (top < headerHeight) {
				if (top < -scrollHeight) {     
					stickMenu.classList.remove('fixed')
					stickMenu.classList.add('bottom')
				}else{            
					stickMenu.classList.remove('bottom')
					stickMenu.classList.add('fixed')
					stickMenu.style.top =  headerHeight + 'px';
				}
				}else{          
				stickMenu.classList.remove('fixed')
				stickMenu.style.top =  pt + 'px';
				}
			})
		}
	}
	
	// AOS
	AOS.init({
		once: true,
	});
}
window.addEventListener('load', () => { doubleAction() })
window.addEventListener('resize', () => { doubleAction() })


// FAQ ACCORDION
const faqWrap = document.querySelectorAll('.faq-box-wrap')
	faqWrap.forEach(wrap => {
		let faqBox = wrap.querySelectorAll('.faq-box')
		faqBox.forEach(bx => {
			let title = bx.querySelector('.faq-box-title')
			let body = bx.querySelector('.faq-box-body')
			if (bx.classList.contains('active')) {
				body.style.maxHeight = body.scrollHeight + 'px'
			}
			title.addEventListener('click', ()=>{
				if (bx.classList.contains('active')) {
					bx.classList.remove('active')
					body.style.maxHeight = null;
				}else{
					// for (let i = 0; i < faqBox.length; i++) {
					// 	faqBox[i].classList.remove('active')
					// 	faqBox[i].querySelector('.faq-box-body').style.maxHeight = null;
					// }
					bx.classList.add('active')
					body.style.maxHeight = body.scrollHeight + 'px';
				}
			})
		});
	});

  
  
})(jQuery);


