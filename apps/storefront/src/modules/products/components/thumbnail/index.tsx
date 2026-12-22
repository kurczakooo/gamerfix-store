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
  smallTags?: boolean | "responsive"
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
  smallTags = false,
  className,
  "data-testid": dataTestid,
}) => {
  const initialImage = thumbnail || images?.[0]?.url
  const tagSize = smallTags
    ? clx(
        "px-1 py-1 font-semibold text-[6px]",
        smallTags === "responsive" && "small:px-2 small:text-small-semi"
      )
    : "px-2 py-1 text-xsmall-semi sm:text-small-semi"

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
      {bestSeller && (
        <span
          className={clx(
            "absolute z-10 rounded-md bg-gray-950 uppercase text-white",
            tagSize,
            smallTags ? "left-1 top-1" : "left-2 top-2",
            smallTags === "responsive" && "small:left-2 small:top-2"
          )}
        >
          Bestseller
        </span>
      )}
      {isNew && (
        <span
          className={clx(
            "absolute z-10 rounded-md bg-[--fg-interactive] uppercase text-white",
            tagSize,
            smallTags ? "right-1 top-1" : "right-2 top-2",
            smallTags === "responsive" && "small:right-2 small:top-2"
          )}
        >
          Nowość
        </span>
      )}
      {lastItems && (
        <span
          className={clx(
            "absolute z-10 rounded-md bg-[--fg-error] uppercase text-white",
            tagSize,
            smallTags ? "right-1 bottom-1" : "right-2 bottom-2",
            smallTags === "responsive" && "small:right-2 small:bottom-2"
          )}
        >
          Ostatnie Sztuki
        </span>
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
