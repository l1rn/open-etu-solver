
export interface VideoMetadata {
    savedVideoPosition: number;
    ytMetadataUrl: string;
    sources: string[];
    duration: number;
    saveStateEnabled: boolean;
    speed: number | null;
    generalSpeed: number | null;
    end: number;
    ytTestTimeout: number;
    completionPercentage: number;
    transcriptLanguages: Object;
    start: number;
    ytKey: string;
    poster: string | null;
    recordedYoutubeIsAvailable: boolean;
    publishCompletionUrl: string;
    ytApiUrl: string;
    prioritizeHls: boolean;
    autoAdvance: boolean;
    saveStateUrl: string;
    transcriptAvailableTranslationsUrl: string;
    transcriptLanguage: string; // NAXUY NADO transcriptLanguages????
    showCaptions: string; // very nice api
    autohideHtml5: boolean;
    streams: string;
    completionEnabled: boolean;
    transcriptTranslationUrl: string;
    captionDataDir: string | null;
    autoplay: boolean;
}