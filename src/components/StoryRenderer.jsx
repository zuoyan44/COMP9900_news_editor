// src/components/StoryRenderer.jsx
import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import TitleBlock from './blocks/TitleBlock';
import ParagraphBlock from './blocks/ParagraphBlock';
import ImageBlock from './blocks/blocksImage';
import VideoBlock from './blocks/blocksVideo';
import GifBlock from './blocks/blocksGif';
import AudioBlock from './blocks/blocksAudio';
import ScrollFramesBlock from './blocks/ScrollFramesBlock';
import ImageMosaicBlock from './blocks/ImageMosaicBlock';
import ScrollFrames2Block from './blocks/ScrollFrames2Block';

// Component responsible for rendering story content with animations
export default function StoryRenderer({ data }) {
  return (
    <div className="story-page font-serif">
      {/* Map through each block and render appropriate component */}
      {data.map((block, index) => (
        <ParallaxBlock key={block.id} index={index}>
          {/* Render title block */}
          {block.type === 'title' && (
            <div className="mb-12">
              <TitleBlock 
                {...block} 
                alignLeft={block.align === 'left'} 
                align={block.align}
              />
            </div>
          )}

          {/* Render paragraph block */}
          {block.type === 'paragraph' && (
            <div className="mb-12">
              <ParagraphBlock 
                {...block} 
                alignLeft={block.align === 'left'} 
                align={block.align}
              />
            </div>
          )}

          {/* Render media blocks (image/video/GIF/audio) */}
          {['image', 'video', 'gif', 'audio'].includes(block.type) && (
            <div className={`
              my-4
              ${block.align === 'left' ? 'float-left mr-8 mb-6 w-1/2 max-w-[350px]' :
                block.align === 'right' ? 'float-right ml-8 mb-6 w-1/2 max-w-[350px]' :
                'mx-auto w-full max-w-[700px]'}
            `}>
              {block.type === 'image' && <ImageBlock {...block} alignLeft={block.align === 'left'} />}
              {block.type === 'video' && <VideoBlock {...block} alignLeft={block.align === 'left'} />}
              {block.type === 'gif' && <GifBlock {...block} alignLeft={block.align === 'left'} />}
              {block.type === 'audio' && <AudioBlock {...block} alignLeft={block.align === 'left'} />}
            </div>
          )}

          {/* Render scrollframes block */}
          {block.type === 'scrollframes' && (
            <div className="my-10 w-full">
              <ScrollFramesBlock
                frames={block.frames || []}
                //height={block.height || 400}
                preload={block.preload ?? true}
              />
            </div>
          )}

          {/* Render scrollframes2 block */}
          {block.type === 'scrollframes2' && (
            <div className="my-10 w-full">
              <ScrollFrames2Block
                frames={block.frames || []}
                height={block.height || 600}
                preload={block.preload ?? true}
              />
            </div>
          )}

          {/* Render image mosaic (multi-image gallery) */}
          {block.type === 'image-mosaic' && (
            <div className="my-12 mx-auto w-full max-w-[1000px]">
              <ImageMosaicBlock
                images={block.images || []}
                captions={block.captions}
                cols={block.cols || { base: 2, lg: 3 }}
                gap={block.gap || 'gap-4'}
              />
            </div>
          )}

        </ParallaxBlock>
      ))}
      
      {/* Clear floats to prevent layout issues */}
      <div className="clear-both"></div>
    </div>
  );
}

// Component that adds parallax animation when blocks come into view
function ParallaxBlock({ children, index }) {
  const controls = useAnimation();
  // Track if element is in viewport
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  // Animate when block comes into view
  React.useEffect(() => {
    if (inView) {
      controls.start({ 
        opacity: 1, 
        y: 0, 
        transition: { duration: 0.6, delay: index * 0.1 } 
      });
    }
  }, [controls, inView, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }} // Initial state before animation
      animate={controls}
      style={{ willChange: 'transform' }} // Performance optimization
      className="clear-both"
    >
      {children}
    </motion.div>
  );
}