gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.config({
    nullTargetWarn: false,
    trialWarn: false
});
/*----  Functions  ----*/
function juanit_img_animation() {
    const boxes = gsap.utils.toArray('.juanit-animation-style1,.juanit-animation-style2,.juanit-animation-style3,.juanit-animation-style4,.juanit-animation-style5,.juanit-animation-style6,.juanit-animation-style7');
    boxes.forEach(img => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img,
                start: "top 70%",
                end: "bottom bottom",
                toggleClass: "active",
                once: true,
            }
        });
    });
}

function getpercentage(x, y, elm) { 
    elm.find('.juanit-fid-inner').html(y + '/' + x);
    var cal = Math.round((y * 100) / x);
    return cal;
}

function juanit_title_animation() {

	ScrollTrigger.matchMedia({
		"(min-width: 1025px)": function() {

		var juanit_var = jQuery('.juanit-heading, .juanit-heading-subheading');
		if (!juanit_var.length) {
			return;
		}
		const quotes = document.querySelectorAll(".juanit-heading-subheading .juanit-title, .juanit-heading .juanit-title");

			quotes.forEach(quote => {

				//Reset if needed
				if (quote.animation) {
					quote.animation.progress(1).kill();
					quote.split.revert();
				}

				var getclass = quote.closest('.juanit-heading-subheading, .juanit-heading').className;
				var animation = getclass.split('animation-');
				if (animation[1] == "style4") return

				quote.split = new SplitText(quote, {
					type: "lines,words,chars",
					linesClass: "split-line"
				});
				gsap.set(quote, { perspective: 400 });

				if (animation[1] == "style1") {
					gsap.set(quote.split.chars, {
						opacity: 0,
						y: "90%",
						rotateX: "-40deg"
					});
				}
				if (animation[1] == "style2") {
					gsap.set(quote.split.chars, {
						opacity: 0,
						x: "50"
					});
				}
				if (animation[1] == "style3") {
					gsap.set(quote.split.chars, {
						opacity: 0,
					});
				}
				quote.animation = gsap.to(quote.split.chars, {
					scrollTrigger: {
						trigger: quote,
						start: "top 90%",
					},
					x: "0",
					y: "0",
					rotateX: "0",
					opacity: 1,
					duration: 1,
					ease: Back.easeOut,
					stagger: .02
				});
			});
		},
	});
}

function juanit_extend_section() {
	const juanit_elm = gsap.utils.toArray('.juanit-extend-animation');
	if (juanit_elm.length == 0) return	
	ScrollTrigger.matchMedia({
		"(min-width: 1200px)": function() {
			 
			juanit_elm.forEach(section => {
				let tl = gsap.timeline({
					scrollTrigger: {
						trigger: section,
						start: "top 50%",
						end: "+=400px",
						scrub: 1
					},
					defaults: { ease: "none" }
				});
				tl.fromTo(section, { clipPath: 'inset(0% 5% 0% 5% round 30px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.5 })	
			});			 
		}
	});
}

function juanit_portfolio4_slider() {
	jQuery(".juanit-element-portfolio-style-4").each(function() {

		if (typeof Swiper !== 'undefined') {

			var juanit_port_slide = new Swiper('.swiper-hover-slide-nav', {
				spaceBetween: 0,
				autoplay :false,
				loop:true,
				slidesPerView: '1',
				navigation: {
					nextEl: '.swiper-button-next',
					prevEl: '.swiper-button-prev',
				},
				breakpoints	: {
					1025: {
						slidesPerView: '4',
					},
					767: {
						slidesPerView: '3',
					},
					575: {
						slidesPerView: '2',
					},
				},
			});
			var juanit_hover_fade1 = new Swiper(".juanit-hover-image-faded", {
				speed: 6000,
				effect: 'fade',
			});
			jQuery('.juanit-main-hover-faded .swiper-hover-slide-nav .swiper-slide').on('mouseover',function(e) {
				e.preventDefault();
				var myindex = jQuery(this).attr('data-swiper-slide-index');
				juanit_hover_fade1.slideTo(myindex, 2000, false);
			});
		}
	});		
}

function juanit_animate_custom_text() {
	if (!jQuery("#js-rotating").length || typeof jQuery.fn.Morphext !== "function") {
		return;
	}
	jQuery("#js-rotating").Morphext({
		animation: "flipInX",
		speed: 3000,
	});
}

function juanit_ihbox_move() {

	var juanit_var = jQuery('.juanit-move-sofa');
	if (!juanit_var.length) {
		return;
	}
	ScrollTrigger.matchMedia({
		"(min-width: 1200px)": function() {

			gsap.set(".juanit-move-sofa", { yPercent:20, })

			gsap.to(".juanit-move-sofa", {		
				yPercent: -50,
				scrollTrigger: {
					scrub: true,
					start: () => "top top", 
					end:() =>  "bottom top",
					scrub:2
				}
			});
		},
		"(max-width:1200px)": function() {
			ScrollTrigger.getAll().forEach(scrub => scrub.kill(true));
		}
	});
}

function juanit_sticky() {

	ScrollTrigger.matchMedia({
		"(min-width: 1200px)": function() {
			let juanit_sticky_container = jQuery(".juanit-sticky-col");
			let section = juanit_sticky_container.closest('section');
			if (!section[0]) {
				section = juanit_sticky_container.closest('.juanit-sticky-section');
			} 
			let tl = gsap.timeline({
				scrollTrigger: {
					pin: juanit_sticky_container,
					scrub: 1,
					start: "top top", 
					trigger: section,
					end: () => "+=" + ((section.height() + 150) - window.innerHeight), 
					invalidateOnRefresh: true
				},
				defaults: { ease: "none", duration: 1 }
			});
		},
	}); 
}

var juanit_active_hover = function() {

	var juanit_var = jQuery('.juanit-element-portfolio-style-4,.juanit-element-static-box-style-2');

	if (!juanit_var.length) {
		return;
	}

	juanit_var.each(function() {
		var juanit_Class = '.swiper-hover-slide-nav .swiper-slide,.juanit-hover-inner li';
		jQuery(this)
			.find(juanit_Class).first()
			.addClass('juanit-active');
		jQuery(this)
			.find(juanit_Class)
			.on('mouseover', function() {
				jQuery(this).addClass('juanit-active').siblings().removeClass('juanit-active');
			});
	});
}


function juanit_staticbox_hover() {
	var juanit_var = jQuery('.juanit-element-static-box-style-1, .juanit-element-static-box-style-4');
	if (!juanit_var.length) {
		return;
	}
	juanit_var.each(function() {
		var juanit_Class = ' .swiper-static-slide-nav li, .juanit-hover-inner li, .juanit-static-box-style-1';
		jQuery(this)
			.find(juanit_Class).first()
			.addClass('juanit-active');
		jQuery(this)
			.find(juanit_Class)
			.on('mouseover', function() {
				jQuery(this).addClass('juanit-active').siblings().removeClass('juanit-active');
			});
	});
}

function juanit_set_tooltip() {
    $('[data-cursor-tooltip]').each(function() {
        var thisele = $(this);
        var thisele_html = thisele.find('.juaniinfotech-box-content').html();
        thisele.attr("data-cursor-tooltip", thisele_html);
    });
}

function juanit_mousehover_tooltip() {

	jQuery("<div id='juanit-portfolio-cursor'><div class='juanit-tooltip-content juaniinfotech-box-content'></div></div>").appendTo("body");

	var juanit_text = jQuery('.juanit-element-portfolio-style-6 .juaniinfotech-post-content');
	var juanit_cursor = jQuery("#juanit-portfolio-cursor");

	jQuery(document).on('mousemove', function(e) {
		var juanit_x = e.clientX;
		var juanit_y = e.clientY;
		juanit_cursor.css({ "transform": "translate3d(" + juanit_x + "px, " + juanit_y + "px, 0px)" });
	})
	tooltiprecall();
}

function tooltiprecall(){
	var juanit_text = jQuery('.juanit-element-portfolio-style-6 .juaniinfotech-post-content');
	var juanit_cursor = jQuery("#juanit-portfolio-cursor");
 
	if (juanit_text.length) {
		juanit_text.each(function() {
			var elm = jQuery(this);
			var juanit_html = elm.find('.juaniinfotech-box-content').html();
			elm.on('mouseenter', function() {
				juanit_cursor.addClass('active').find('.juanit-tooltip-content').html(juanit_html);
			}).on('mouseleave', function(e) {
				juanit_cursor.removeClass('active').find('.juanit-tooltip-content').html('');
			});
		});
	}
}

var juanit_vertical_scroll_fix_area = function() {
	if (typeof Swiper !== 'undefined') { 

		var swiper = new Swiper("section .juanit-column:nth-child(2) .juanit-vertical-scroller-wrapper", {
			direction		: "vertical",
			createElements	: true,
			slideClass		: 'juanit-ele',
			centeredSlides: true,
			slidesPerView: 'auto',
			allowTouchMove: false,
			loop			: true,
			autoplay		: { 
				delay: 100,
			},
			speed			: 3000,
			spaceBetween  : 30,
			breakpoints: {		
				768: {
					spaceBetween  : 30,
					slidesPerView	: 2,
				},
				576: {
					slidesPerView	: 2,	
				},
			}
		});
		var swiper = new Swiper(".pbm-scroll-reverce .juanit-vertical-scroller-wrapper", {
			direction		: "vertical",
			createElements	: true,
			slideClass		: 'juanit-ele',
			slidesPerView	: 1,
			centeredSlides: true,
			allowTouchMove: false,
			loop			: true,
			autoplay: {
				delay: 100,
				reverseDirection: true,
				disableOnInteraction: false,
			},
			speed			: 3000,
			spaceBetween  	: 30,
			breakpoints: {		
				768: {
					spaceBetween  : 30,
					slidesPerView	: 2,
				},
				576: {
					slidesPerView	: 2,	
				},
			}
		});
	}
}

var juanit_staticbox_hover_slide = function() {
	if (typeof Swiper !== 'undefined') {
		
		var juanit_hover_image = new Swiper(".juanit-element-static-box-style-2 .juanit-static-image", {
			speed: 600,
			effect: 'fade',
		});
		var juanit_hover_image1 = new Swiper(".juanit-element-static-box-style-4 .juanit-static-image", {
			speed: 600,
			effect: 'fade',
		});
		var juanit_hover_desc = new Swiper(".juanit-element-static-box-style-4 .juanit-static-desc", {
			speed: 600,
			effect: 'fade',
        });

		jQuery('.swiper-static-slide-nav li').on('mouseover', function(e) {
		e.preventDefault();
			var myindex = jQuery(this).index();		
	
            if (jQuery(this).closest('.juanit-element-static-box-style-4').length > 0) {       
                juanit_hover_desc.slideTo(myindex, 600);   // Slide description in Style 4
                juanit_hover_image1.slideTo(myindex, 600); // Slide image in Style 4
            } else {
                // If not Style 4, skip description or handle differently
                juanit_hover_image.slideTo(myindex, 600, false);  // Slide only image for Style 2
            }
           
		});
	}
}

ScrollTrigger.matchMedia({
    "(max-width: 1200px)": function() {
        ScrollTrigger.getAll().forEach(t => t.kill());
    }
});

// on ready
jQuery(document).ready(function() {
	juanit_title_animation();
	juanit_portfolio4_slider();
	juanit_ihbox_move();
	juanit_active_hover();
	juanit_staticbox_hover();
	juanit_staticbox_hover_slide();

});

// on resize
jQuery(window).resize(function() {
	juanit_title_animation();
	juanit_img_animation();
});

// on load
jQuery(window).on('load', function(){
    juanit_extend_section();
	juanit_img_animation();
	juanit_sticky();
	juanit_animate_custom_text();
	juanit_set_tooltip();
	juanit_mousehover_tooltip();
	juanit_vertical_scroll_fix_area();
	
	jQuery('[data-magnetic]').each(function() { new Magnetic(this); });
	gsap.delayedCall(1, () =>
		ScrollTrigger.getAll().forEach((t) => {
			t.refresh();
		})
	);	
	
	setTimeout(cleaning, 500);
	function cleaning(){
		ScrollTrigger.refresh(); 
	}
});
