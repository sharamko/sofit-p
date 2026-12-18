import Achieve from '@/blocks/Achieve/Achieve';
import Faq from '@/blocks/Faq/Faq';
import Form from '@/blocks/Form/Form';
import Hero from '@/blocks/Hero/Hero';
import How from '@/blocks/How/How';
import Meet from '@/blocks/Meet/Meet';
import Perfect from '@/blocks/Perfect/Perfect';
import Reviews from '@/blocks/Reviews/Reviews';
import Start from '@/blocks/Start/Start';
import Stories from '@/blocks/Stories/Stories';
import Tariffs from '@/blocks/Tariffs/Tariffs';
import Transform from '@/blocks/Transform/Transform';
import What from '@/blocks/What/What';
import React from 'react';

const Mainpage = ({ data }) => {
  const blocks = data?.blocks;

  function BlockRenderer(block) {
    switch (block.__component) {
      case 'blocks.hero':
        return <Hero key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.meet':
        return <Meet key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.perfect':
        return (
          <Perfect key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.transform':
        return (
          <Transform key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.achieve':
        return (
          <Achieve key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.tariffs':
        return (
          <Tariffs key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.how':
        return <How key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.what':
        return <What key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.start':
        return <Start key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.stories':
        return (
          <Stories key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.reviews':
        return (
          <Reviews key={`${block.__component}_${block.id}`} data={block} />
        );
      case 'blocks.faq':
        return <Faq key={`${block.__component}_${block.id}`} data={block} />;
      case 'blocks.form':
        return <Form key={`${block.__component}_${block.id}`} data={block} />;

      default:
        return null;
    }
  }
  if (!blocks) return null;
  return <main>{blocks?.map((block) => BlockRenderer(block))}</main>;
};

export default Mainpage;
