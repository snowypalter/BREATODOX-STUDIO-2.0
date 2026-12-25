import React from 'react';
import { Composition } from 'remotion';
import { PortfolioOpening } from './compositions/PortfolioOpening';
import { PortfolioFilmShowcase } from './compositions/PortfolioFilmShowcase';
import { PortfolioMinimalShowcase } from './compositions/PortfolioMinimalShowcase';
import { FPS, HEIGHT, WIDTH } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PortfolioMinimalShowcase"
        component={PortfolioMinimalShowcase}
        durationInFrames={780}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PortfolioOpening"
        component={PortfolioOpening}
        durationInFrames={450}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PortfolioFilmShowcase"
        component={PortfolioFilmShowcase}
        durationInFrames={960}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
