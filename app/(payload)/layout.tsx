/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import config from '@payload-config'
import '@payloadcms/next/css'
import './custom.css'
import type { ServerFunctionClient } from 'payload'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import { connection } from 'next/server'
import React from 'react'

import { importMap } from './admin/importMap.js'
import { adminFontCss } from '../(frontend)/fonts'
import { getContent } from '@/cms/content'

// Payload's admin renders per request (it reads the clock and the session); opt it out of
// Next.js instant-navigation/prerender validation, like the admin page.
export const instant = false

type Args = {
  children: React.ReactNode
}

const serverFunction: ServerFunctionClient = async function (args) {
  'use server'
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

// Edited: wait for the request first. Otherwise Payload's session check (jose reads `new Date()`) can run
// while Next.js still prerenders, which fails the render and shows React errors #419/#441 in the admin.
const Layout = async ({ children }: Args) => {
  await connection()
  const { fonts } = await getContent('design')
  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      {/* Edited: the website's fonts for the admin (Geist, titles in the "Design" heading font), see custom.css */}
      <style dangerouslySetInnerHTML={{ __html: adminFontCss(fonts.heading) }} />
      {children}
    </RootLayout>
  )
}

export default Layout
