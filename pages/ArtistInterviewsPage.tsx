"use client"

import React from "react"
import PageWrapper from "@/components/PageWrapper"
import VideoCard from "@/components/VideoCard"
import ArtistCard from "@/components/ArtistCard"
import Hero from "@/components/Hero"
import { useState, useEffect } from "react"
import { getVideos } from "@/services/dataService";
import { DataService } from "@/services/dataService";
import type { Video, Artist } from "../types";
import {
  Mic,
  Music,
  Lightbulb,
  Globe,
  Users,
  Sparkles,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ArtistInterviewsPage = () => {
  const [videos, setVideos] = useState<Video[]>([])
  const [artists, setArtists] = useState<Artist[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const videosData = await getVideos()
        const artistsData = await DataService.getArtists()
        const interviewVideos = videosData.filter(
          (video) => video.type === "interview"
        );
        setVideos(interviewVideos);
        setArtists(artistsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <PageWrapper>
      <Hero
        title="Artist Interviews"
        subtitle="Go behind the scenes with exclusive interviews featuring Caribbean music's biggest stars. Discover their stories, inspirations, and what drives their creative process."
        backgroundImage="/reggae-artist-interview-studio.jpg"
      />
      <div className="mt-[-2rem] mb-8 flex items-center justify-center gap-2 text-lg bg-black/50 p-2 rounded-full w-fit mx-auto">
        <Mic className="h-5 w-5 text-yellow-400" />
        <span className="text-white font-bold">
          {videos.length} Exclusive Interviews
        </span>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-bruk-gradient">
            Latest Interviews
          </h2>
          <p className="text-gray-300 text-lg">
            Intimate conversations with the voices shaping Caribbean music
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </div>

      {/* Featured Artists Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-bruk-gradient">
              Featured Artists
            </h2>
            <p className="text-gray-300 text-lg">
              Meet the talented artists we've had the pleasure of interviewing
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artists.map((artist, index) => (
              <ArtistCard key={index} artist={artist} />
            ))}
          </div>
        </div>
      </section>

      {/* What We Discuss Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-bruk-gradient">
              What We Discuss
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Music className="h-12 w-12 text-yellow-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Musical Journey</h3>
              <p className="text-gray-400">
                From humble beginnings to stardom - we explore each artist's
                unique path in music.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Lightbulb className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Creative Process</h3>
              <p className="text-gray-400">
                Dive deep into how artists create their music, from inspiration
                to final production.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Globe className="h-12 w-12 text-red-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Cultural Impact</h3>
              <p className="text-gray-400">
                Discussing how Caribbean music influences and connects cultures
                worldwide.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="h-12 w-12 text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Collaborations</h3>
              <p className="text-gray-400">
                Behind-the-scenes stories of working with other artists and
                producers.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Sparkles className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Future Plans</h3>
              <p className="text-gray-400">
                Exclusive insights into upcoming projects and career
                aspirations.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Heart className="h-12 w-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Personal Stories</h3>
              <p className="text-gray-400">
                Intimate moments and personal experiences that shaped their
                artistry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Want To Be Interviewed? Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 via-red-500 to-green-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Want To Be Interviewed?</h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Are you an artist with a story to tell? We'd love to feature you in
            an exclusive interview.
          </p>
          <Button size="lg">Get In Touch</Button>
        </div>
      </section>
    </PageWrapper>
  );
};

export default ArtistInterviewsPage;