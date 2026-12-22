import { Container, clx } from "@modules/common/components/ui"
import Image from "next/image"
import React from "react"
import { getThumbnailImageUrl } from "@lib/data/images"

import PlaceholderImage from "@modules/common/icons/placeholder-image"

type ThumbnailProps = {
  thumbnail?: string | null
  images?: { url?: string }[] | null
  size?: "small" | "medium" | "large" | "full" | "square"
  isFeatured?: boolean
  isNew: boolean
  bestSeller: boolean
  lastItems: boolean
  smallTags?: boolean
  className?: string
  "data-testid"?: string
}

const Thumbnail: React.FC<ThumbnailProps> = ({
  thumbnail,
  images,
  size = "small",
  isFeatured,
  isNew,
  bestSeller,
  lastItems,
  smallTags,
  className,
  "data-testid": dataTestid,
}) => {
  const initialImage = thumbnail || images?.[0]?.url

  return (
    <Container
      className={clx(
        "relative w-full overflow-hidden p-4 bg-ui-bg-subtle shadow-elevation-card-rest rounded-large group-hover:shadow-elevation-card-hover transition-shadow ease-in-out duration-150",
        className,
        {
          "aspect-[11/14]": isFeatured,
          "aspect-[9/16]": !isFeatured && size !== "square",
          "aspect-[1/1]": size === "square",
          "w-[180px]": size === "small",
          "w-[290px]": size === "medium",
          "w-[440px]": size === "large",
          "w-full": size === "full",
        }
      )}
      data-testid={dataTestid}
    >
      <ImageOrPlaceholder image={initialImage} size={size} />
      {!smallTags && (
        <>
          {bestSeller && (
            <span className="absolute left-2 top-2 z-10 rounded-md bg-gray-950 px-2 py-1 text-xsmall-semi sm:text-small-semi uppercase text-white">
              Bestseller
            </span>
          )}
          {isNew && (
            <span className="absolute right-2 top-2 z-10 rounded-md bg-[--fg-interactive] px-2 py-1 text-xsmall-semi sm:text-small-semi uppercase text-white">
              Nowość
            </span>
          )}
          {lastItems && (
            <span className="absolute justify-end right-2 bottom-2 z-10 rounded-md bg-[--fg-error] px-2 py-1 text-xsmall-semi sm:text-small-semi uppercase text-white">
              Ostatnie Sztuki
            </span>
          )}
        </>
      )}
      {smallTags && (
        <>
          {bestSeller && (
            <span className="absolute left-1 top-1 z-10 rounded-md bg-gray-950 px-1 py-1 font-semibold text-[6px] uppercase text-white">
              Bestseller
            </span>
          )}
          {isNew && (
            <span className="absolute right-1 top-1 z-10 rounded-md bg-[--fg-interactive] px-1 py-1 font-semibold text-[6px] uppercase text-white">
              Nowość
            </span>
          )}
          {lastItems && (
            <span className="absolute justify-end right-1 bottom-1 z-10 rounded-md bg-[--fg-error] px-1 py-1 font-semibold text-[6px] uppercase text-white">
              Ostatnie Sztuki
            </span>
          )}
        </>
      )}
    </Container>
  )
}

const ImageOrPlaceholder = ({
  image,
  size,
}: Pick<ThumbnailProps, "size"> & { image?: string }) => {
  const optimizedImage = image ? getThumbnailImageUrl(image) : undefined

  return optimizedImage ? (
    <Image
      src={optimizedImage}
      alt="Thumbnail"
      className="absolute inset-0 object-cover object-center"
      draggable={false}
      sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
      fill
    />
  ) : (
    <div className="w-full h-full absolute inset-0 flex items-center justify-center">
      <PlaceholderImage size={size === "small" ? 16 : 24} />
    </div>
  )
}

export default Thumbnail
