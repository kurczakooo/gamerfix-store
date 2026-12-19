import React from "react"

import { IconProps } from "types/icon"

const Search: React.FC<IconProps> = ({
  size = "24",
  color = "currentColor",
  ...attributes
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...attributes}
    >
      <path d="M0 0h24v24H0z" fill="none" />
      <path
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeWidth="2"
        d="m21 21l-4.486-4.494M19 10.5a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0Z"
      />
    </svg>
  )
}

export default Search
