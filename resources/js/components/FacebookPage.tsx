import { useEffect } from 'react'

declare global {
  interface Window {
    FB: any
    fbAsyncInit: () => void
  }
}

export default function FacebookPage() {
  useEffect(() => {
    const parse = () => {
      if (window.FB) {
        window.FB.XFBML.parse()
      }
    }

    // Si ya está cargado
    if (window.FB) {
      setTimeout(parse, 300)
    } else {
      window.fbAsyncInit = function () {
        window.FB.init({
          xfbml: true,
          version: 'v24.0',
        })

        setTimeout(parse, 300)
      }

      const scriptId = 'facebook-jssdk'
      if (!document.getElementById(scriptId)) {
        const js = document.createElement('script')
        js.id = scriptId
        js.async = true
        js.defer = true
        js.crossOrigin = 'anonymous'
        js.src = 'https://connect.facebook.net/es_ES/sdk.js'
        document.body.appendChild(js)
      }
    }

    // 👇 CLAVE: reparse al cambiar tamaño
    window.addEventListener('resize', parse)

    return () => {
      window.removeEventListener('resize', parse)
    }
  }, [])

  return (
    <div className="w-full overflow-hidden">
      <div
        className="fb-page"
        data-href="https://www.facebook.com/ADFPRENSA"
        data-tabs="timeline"
        data-height="350"
        data-small-header="true"
        data-adapt-container-width="true"
        data-hide-cover="false"
        data-show-facepile="true"
      />
    </div>
  )
}
