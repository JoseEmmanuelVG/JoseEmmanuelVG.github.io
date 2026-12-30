import ProjectArtwork from "./ProjectArtwork";
import type { ProjectImage } from "../../lib/content";

export default function ProjectMediaGallery({
  images,
  coverImage,
}: {
  images?: ProjectImage[];
  coverImage?: string;
}) {
  const galleryImages = images?.filter((image) => image.src !== coverImage);
  if (!galleryImages?.length) return null;

  return (
    <section
      aria-labelledby="project-gallery-title"
      className="space-y-4"
    >
      <h2
        className="text-section-heading font-semibold text-foreground"
        id="project-gallery-title"
      >
        Project gallery
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {galleryImages.map((image) => (
          <figure key={image.src}>
            <ProjectArtwork
              alt={image.alt}
              sizes="(max-width: 640px) 100vw, 50vw"
              src={image.src}
              className="rounded-xl border border-border"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
