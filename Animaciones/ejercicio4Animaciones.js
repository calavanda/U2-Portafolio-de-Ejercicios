
const { animate, svg, stagger } = anime;

window.addEventListener('load', () => {
    try {

        const drawableElements = svg.createDrawable('.letter');

        console.log('Animating drawables (UMD):', drawableElements);

        animate(drawableElements, {
            draw: ['0 0', '0 1', '1 1'],
            ease: 'inOutQuart',
            duration: 3000,
            delay: stagger(400),
            loop: true,
            alternate: true,
            autoplay: true
        });

        drawableElements.forEach(drawable => {
            const el = drawable.element;
            
            el.addEventListener('mouseenter', () => {
                animate(el, {
                    scale: 1.15,
                    duration: 600,
                    ease: 'outElastic(1, .6)'
                });
            });

            el.addEventListener('mouseleave', () => {
                animate(el, {
                    scale: 1,
                    duration: 600,
                    ease: 'outElastic(1, .6)'
                });
            });
        });

    } catch (error) {
        console.error('Anime.js UMD Animation Error:', error);
    }
});
