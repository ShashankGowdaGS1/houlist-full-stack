import React, { createRef, useRef } from "react"

function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}

const ImageCursorTrail = ({
  items,
  className,
  imgClass = "w-40 h-48",
  distance = 20,
  maxNumberOfImages = 5,
  fadeAnimation = false,
}) => {
  const containerRef = useRef(null)
  const refs = useRef(items.map(() => createRef()))
  const currentZIndexRef = useRef(1)

  let globalIndex = 0
  let last = { x: 0, y: 0 }

  const activate = (image, x, y) => {
    const containerRect = containerRef.current?.getBoundingClientRect()
    if (!containerRect) return

    const relativeX = x - containerRect.left
    const relativeY = y - containerRect.top

    image.style.left = `${relativeX}px`
    image.style.top = `${relativeY}px`

    if (currentZIndexRef.current > 40) currentZIndexRef.current = 1

    image.style.zIndex = String(currentZIndexRef.current)
    currentZIndexRef.current++

    image.dataset.status = "active"

    if (fadeAnimation) {
      setTimeout(() => {
        image.dataset.status = "inactive"
      }, 1500)
    }

    last = { x, y }
  }

  const deactivate = (image) => {
    if (!image) return
    image.dataset.status = "inactive"
  }

  const distanceFromLast = (x, y) => Math.hypot(x - last.x, y - last.y)

  const handleMove = (e) => {
    if (distanceFromLast(e.clientX, e.clientY) > window.innerWidth / distance) {
      const lead = refs.current[globalIndex % refs.current.length].current

      const tail =
        refs.current[
          (globalIndex - maxNumberOfImages) % refs.current.length
        ]?.current

      if (lead) activate(lead, e.clientX, e.clientY)
      if (tail) deactivate(tail)

      globalIndex++
    }
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={(e) => handleMove(e)}
      className={cn(
        "relative grid h-[600px] w-full place-content-center overflow-hidden rounded-lg",
        className
      )}
    >
      {items.map((item, index) => (
        <img
          key={index}
          ref={refs.current[index]}
          src={item}
          alt={`image-${index}`}
          data-status="inactive"
          className={cn(
            "absolute -translate-x-1/2 -translate-y-1/2 scale-0 rounded-3xl object-cover transition-all duration-300 data-[status=active]:scale-100 data-[status=active]:opacity-100",
            imgClass
          )}
        />
      ))}
    </section>
  )
}

export default ImageCursorTrail