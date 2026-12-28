// GATHR Media Provider Architecture
// Replaceable media provider system.
//
// AI-generated videos come from an actual connected video-generation provider.
// Until a provider is connected, this falls back to licensed stock footage,
// uploaded media, or clearly labelled demo assets.
//
// To connect a real AI video provider, extend MediaProvider and swap the
// default export in this file.

export type PlaybackMode = "scroll-controlled" | "autoplay" | "loop";
export type OverlayStyle = "none" | "dark-gradient" | "light-gradient";
export type VideoPosition = "center" | "cover" | "contain";
export type PreloadMode = "none" | "metadata" | "auto";

export interface MediaAsset {
  type: "video" | "image";
  url: string;
  poster?: string;
  playback?: PlaybackMode;
  overlay?: OverlayStyle;
  position?: VideoPosition;
  muted?: boolean;
  preload?: PreloadMode;
  label?: string;
}

export interface EventMediaConfig {
  media?: {
    type?: "video" | "image";
    url?: string;
    poster?: string;
    playback?: PlaybackMode;
    overlay?: OverlayStyle;
    position?: VideoPosition;
    muted?: boolean;
    preload?: PreloadMode;
    label?: string;
  };
}

export interface MediaProvider {
  resolveHeroMedia(config: EventMediaConfig): Promise<MediaAsset>;
  resolvePageMedia(pageKey: string): Promise<MediaAsset | null>;
  isProviderConnected(): boolean;
}

class DefaultMediaProvider implements MediaProvider {
  private providerConnected = false;

  private readonly demoVideos: Record<string, MediaAsset> = {
    "cinematic-hero": {
      type: "video",
      url: "/media/demo/cinematic-hero.webm",
      poster: "/media/demo/cinematic-hero-poster.svg",
      playback: "scroll-controlled",
      overlay: "dark-gradient",
      position: "center",
      muted: true,
      preload: "metadata",
      label: "Demo stock footage (placeholder)",
    },
    "explore-hero": {
      type: "video",
      url: "/media/demo/explore-hero.webm",
      poster: "/media/demo/explore-hero-poster.svg",
      playback: "autoplay",
      overlay: "dark-gradient",
      position: "center",
      muted: true,
      preload: "metadata",
      label: "Demo stock footage (placeholder)",
    },
    "ai-generation-bg": {
      type: "video",
      url: "/media/demo/ai-generation-bg.webm",
      poster: "/media/demo/ai-generation-bg-poster.svg",
      playback: "loop",
      overlay: "dark-gradient",
      position: "center",
      muted: true,
      preload: "metadata",
      label: "Demo stock footage (placeholder)",
    },
  };

  private readonly pageMedia: Record<string, MediaAsset> = {
    home: this.demoVideos["cinematic-hero"],
    explore: this.demoVideos["explore-hero"],
    "ai-generation": this.demoVideos["ai-generation-bg"],
  };

  isProviderConnected(): boolean {
    return this.providerConnected;
  }

  async resolveHeroMedia(config: EventMediaConfig): Promise<MediaAsset> {
    const media = config.media;
    if (!media || !media.url) {
      return this.demoVideos["cinematic-hero"];
    }

    return {
      type: media.type ?? "video",
      url: media.url,
      poster: media.poster,
      playback: media.playback ?? "scroll-controlled",
      overlay: media.overlay ?? "dark-gradient",
      position: media.position ?? "center",
      muted: media.muted ?? true,
      preload: media.preload ?? "metadata",
      label: media.label ?? "User-provided media",
    };
  }

  async resolvePageMedia(pageKey: string): Promise<MediaAsset | null> {
    return this.pageMedia[pageKey] ?? null;
  }

  connectProvider(connected: boolean): void {
    this.providerConnected = connected;
  }
}

export const mediaProvider: MediaProvider = new DefaultMediaProvider();
