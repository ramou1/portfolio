"use client";
import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { projects, participations, arts } from "@/app/data";
import Card from "../../components/Card/Card";
import Search from "../../components/Search/Search";
import "@/app/globals.css";
import { useI18n } from "@/i18n/LocaleProvider";
import { readCopy } from "@/i18n/copy";

const Slider = dynamic(() => import("react-slick"), {
  ssr: false,
  loading: () => <ProjectsSliderFallback />,
});

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Project } from "@/models/Project";

function ProjectsSliderFallback() {
  const { t } = useI18n();
  return <h2 className="text-center">{t.loading}</h2>;
}

export default function Projects() {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [searchResults, setSearchResults] = useState<Project[] | null>(null);
  const allProjects = [...projects, ...participations, ...arts];

  const settings = useMemo(
    () => ({
      speed: 500,
      slidesToShow: 4,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      pauseOnHover: true,
      dots: true,
      arrows: false,
      customPaging: function () {
        return (
          <div className="carousel-dot w-3 h-3 mt-4 mx-2 rounded-full cursor-pointer" />
        );
      },
      responsive: [
        {
          breakpoint: 1200,
          settings: { slidesToShow: 3, slidesToScroll: 1 },
        },
        {
          breakpoint: 900,
          settings: { slidesToShow: 2, slidesToScroll: 1 },
        },
        {
          breakpoint: 600,
          settings: { slidesToShow: 1, slidesToScroll: 1 },
        },
      ],
    }),
    []
  );

  // Helper function to determine if a file is a video
  const getMediaType = (url: string) => {
    if (!url) return "image";
    return url.endsWith(".mp4") || url.endsWith(".mov") ? "video" : "image";
  };

  const navigateToProject = (id: any) => {
    router.push(`/projects/${id}`);
  };

  const handleSearch = (results: Project[] | null) => {
    setSearchResults(results);
  };

  return (
    <div className="w-full">
      <style>{`
        .slick-dots li .carousel-dot {
          background-color: #9ca3af;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .slick-dots li.slick-active .carousel-dot {
          background-color: var(--accent-color);
          transform: scale(1.35);
        }
      `}</style>
      <h1 className="text-center text-5xl font-bold mt-12">{t.myProjects}</h1>
      
      {/* Componente de pesquisa */}
      <div className="mt-8">
        <Search 
          allProjects={allProjects} 
          onSearch={handleSearch} 
          className="mb-8" 
        />
      </div>

      {searchResults ? (
        // Exibir resultados da pesquisa
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 project-result">
            {searchResults.map((project) => {
              const firstMedia = project.images[0];
              const mediaType = getMediaType(firstMedia);
              
              return (
                <div key={project.id}>
                  <Card
                    media={firstMedia}
                    title={readCopy(project.title, locale)}
                    category={project.category}
                    mediaType={mediaType}
                    onClick={() => navigateToProject(project.id)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        // Exibir visualização normal com sliders
        <>
          <div className="relative mt-4 mb-10">
            <Slider {...settings} infinite={projects.length > 4}>
              {projects.map((project) => {
                const firstMedia = project.images[0];
                const mediaType = getMediaType(firstMedia);
                
                return (
                  <div key={project.id} className="px-2">
                    <Card
                      media={firstMedia}
                      title={readCopy(project.title, locale)}
                      category={project.category}
                      mediaType={mediaType}
                      inCarousel
                      onClick={() => navigateToProject(project.id)}
                    />
                  </div>
                );
              })}
            </Slider>
          </div>

          <hr className="mt-12 mb-12 border-gray-300" />

          <h1 className="text-4xl text-center font-bold mb-4">
            {t.participated}
          </h1>

          <div className="relative mb-10">
            <Slider
              {...settings}
              infinite={false}
              speed={600}
              responsive={[
                {
                  breakpoint: 1200,
                  settings: { slidesToShow: 3, slidesToScroll: 1, infinite: true },
                },
                {
                  breakpoint: 900,
                  settings: { slidesToShow: 2, slidesToScroll: 1, infinite: true },
                },
                {
                  breakpoint: 600,
                  settings: { slidesToShow: 1, slidesToScroll: 1, infinite: true },
                },
              ]}
            >
              {participations.map((project) => {
                const firstMedia = project.images[0];
                const mediaType = getMediaType(firstMedia);

                return (
                  <div key={project.id} className="px-2">
                    <Card
                      media={firstMedia}
                      title={readCopy(project.title, locale)}
                      category={project.category}
                      mediaType={mediaType}
                      inCarousel
                      onClick={() => navigateToProject(project.id)}
                    />
                  </div>
                );
              })}
            </Slider>
          </div>

          <hr className="mt-12 mb-12 border-gray-300" />

          <h1 className="text-4xl text-center font-bold mb-4">{t.myArt}</h1>

          <div className="relative mb-10">
            <Slider {...settings} infinite={arts.length > 4}>
              {arts.map((project) => {
                const firstMedia = project.images[0];
                const mediaType = getMediaType(firstMedia);

                return (
                  <div key={project.id} className="px-2">
                    <Card
                      media={firstMedia}
                      title={readCopy(project.title, locale)}
                      category={project.category}
                      mediaType={mediaType}
                      inCarousel
                      onClick={() => navigateToProject(project.id)}
                    />
                  </div>
                );
              })}
            </Slider>
          </div>
        </>
      )}
    </div>
  );
}