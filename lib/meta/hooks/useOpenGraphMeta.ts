import { useEffect } from 'react'

import { type Metadata } from '../types/Metadata.js'
import { updateElementAttributes } from '../utils/updateElementAttributes.js'

type Params = Metadata['openGraph']

type Options = {
  auto?: boolean
  isEnabled?: boolean
}

export function useOpenGraphMeta(
  params: Params = {},
  {
    auto = true,
    isEnabled = true,
  }: Options = {},
) {
  const description = isEnabled ? params.description : undefined
  const image = isEnabled ? params.image : undefined
  const imageAlt = isEnabled ? params.imageAlt ?? (auto ? params.description : undefined) : undefined
  const siteName = isEnabled ? params.siteName : undefined
  const title = isEnabled ? params.title : undefined
  const type = isEnabled ? params.type ?? (auto ? 'website' : undefined) : undefined
  const url = isEnabled ? params.url : undefined

  useEffect(() => updateElementAttributes('meta', [
    { key: true, name: 'property', value: 'og:description' },
    { name: 'content', value: description },
  ], {
    autoCreate: auto,
    autoDestroy: auto,
  }), [auto, description])

  useEffect(() => updateElementAttributes('meta', [
    { key: true, name: 'property', value: 'og:image' },
    { name: 'content', value: image },
  ], {
    autoCreate: auto,
    autoDestroy: auto,
  }), [auto, image])

  useEffect(() => updateElementAttributes('meta', [
    { key: true, name: 'property', value: 'og:image:alt' },
    { name: 'content', value: imageAlt },
  ], {
    autoCreate: auto,
    autoDestroy: auto,
  }), [auto, imageAlt])

  useEffect(() => updateElementAttributes('meta', [
    { key: true, name: 'property', value: 'og:site_name' },
    { name: 'content', value: siteName },
  ], {
    autoCreate: auto,
    autoDestroy: auto,
  }), [auto, siteName])

  useEffect(() => updateElementAttributes('meta', [
    { key: true, name: 'property', value: 'og:title' },
    { name: 'content', value: title },
  ], {
    autoCreate: auto,
    autoDestroy: auto,
  }), [auto, title])

  useEffect(() => updateElementAttributes('meta', [
    { key: true, name: 'property', value: 'og:type' },
    { name: 'content', value: type },
  ], {
    autoCreate: auto,
    autoDestroy: auto,
  }), [auto, type])

  useEffect(() => updateElementAttributes('meta', [
    { key: true, name: 'property', value: 'og:url' },
    { name: 'content', value: url },
  ], {
    autoCreate: auto,
    autoDestroy: auto,
  }), [auto, url])
}
