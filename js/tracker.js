
    function getObjectWithLowercasedKeys(object) {
        return Object.keys(object).reduce((reduction, key) => {
            reduction[key.toLowerCase()] = object[key]
            return reduction
        }, {})
    }

    function getUserAgentStringForHTTPHeaders(httpHeaders) {
        return getObjectWithLowercasedKeys(httpHeaders)["user-agent"]
    }

    function getBrowserSessionID() {
        const existingSessionID = localStorage.getItem("session_id")
        if (existingSessionID) {
            return existingSessionID
        } else {
            const sessionID = crypto.randomUUID()
            localStorage.setItem("session_id", sessionID)
            return sessionID
        }
    }

    function getUTMSource() {
        const urlParams = new URLSearchParams(window.location.search)
        const utmSource = urlParams.get("utm_source")
        return utmSource != null ? utmSource : undefined
    }

    function getSanitizedDomain(text) {
        if (text.includes(".")) {
            if (text.includes("http")) {
                return new URL(text).hostname.replace("www.", "")
            } else {
                let domain = text

                domain = domain.split("/")[0]

                domain = domain.split("?")[0]

                if (domain.includes("www.")) {
                    domain = domain.split("www.")[1]
                }

                return domain
            }
        } else {
            throw new Error()
        }
    }

    function getIsAgentVisitQualified() {
        const userAgentString = getUserAgentStringForHTTPHeaders({"host":"app-jphkab33wa-uc.a.run.app","accept-language":"","cache-control":"private,no-store","cdn-loop":"Fastly, Fastly","fastly-client":"1","fastly-client-ip":"62.133.61.131","fastly-ff":"s48hDkrIORDrAz3sjuyh5gIWcInqIjSROZ47KAY+w/I=!RTM!cache-rtm-ehrd2290042-RTM, s48hDkrIORDrAz3sjuyh5gIWcInqIjSROZ47KAY+w/I=!RTM!cache-rtm-ehrd2290050-RTM","fastly-orig-accept-encoding":"gzip, deflate, br","fastly-ssl":"1","fastly-temp-xff":"62.133.61.131, 62.133.61.131","pragma":"no-cache","referer":"https://www.lazarev.agency/","via":"1.1 Firebase Hosting","x-country-code":"NL","x-firebase-channel":"live","x-firebase-hosting-channel":"live","x-forwarded-for":"62.133.61.131,66.249.93.233","x-forwarded-host":"darkvisitors.com","x-forwarded-server":"cache-rtm-ehrd2290042-RTM","x-forwarded-url":"/tracker.js?project_key=471d95ab-345d-4bbf-b55a-7d31ba967b97","x-timer":"S1762658580.167655,VS0","x-varnish":"3992183026, 3026562573","accept":"*/*","user-agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2.1 Safari/605.1.15","x-cloud-trace-context":"4b0bff911c8641bb6280b7358b53c30c/654702535105941849","x-forwarded-proto":"https","traceparent":"00-4b0bff911c8641bb6280b7358b53c30c-0915f87ca6899159-00","forwarded":"for=\"66.249.93.233\";proto=https","accept-encoding":"br, gzip"})
        const userAgentData = navigator.userAgentData ? JSON.parse(JSON.stringify(navigator.userAgentData)) : undefined

        const hasWebdriver = navigator.webdriver
        const isHeadless = userAgentString.toLowerCase().includes("headless") || navigator.userAgent.toLowerCase().includes("headless") || (userAgentData && userAgentData.brands.find((brandItem) => {
            return brandItem.brand.toLowerCase().includes("headless")
        }))
        const isChromium = userAgentData && userAgentData.brands.length == 2 && userAgentData.brands.find((brandItem) => {
            return brandItem.brand.toLowerCase().includes("chromium")
        }) && userAgentData.brands.find((brandItem) => {
            return brandItem.brand.toLowerCase().includes("not") && brandItem.brand.toLowerCase().includes("brand")
        })
        const isDarkVisitor = userAgentString.toLowerCase().includes("dark visitor") || navigator.userAgent.toLowerCase().includes("dark visitor")

        return hasWebdriver || isHeadless || isChromium || isDarkVisitor
    }

    function getIsReferralVisitQualified() {
        const utmSource = getUTMSource()

        if (document.referrer != "") {
            const sanitizedReferrerDomain = getSanitizedDomain(document.referrer)
            return ["chatgpt.com","claude.ai","copilot.microsoft.com","chat.deepseek.com","gemini.google.com","meta.ai","chat.mistral.ai","perplexity.ai"].some((referrerDomain) => {
                return sanitizedReferrerDomain.includes(referrerDomain)
            })
        } else if (utmSource) {
            return ["chatgpt.com","claude.ai","copilot.microsoft.com","chat.deepseek.com","gemini.google.com","meta.ai","chat.mistral.ai","perplexity.ai"].some((referrerDomain) => {
                return utmSource.includes(referrerDomain)
            })
        } else {
            return false
        }
    }
    
    if (getIsAgentVisitQualified() || getIsReferralVisitQualified()) {
        fetch("https://darkvisitors.com/track", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }, 
            body: JSON.stringify({
                project_key: "471d95ab-345d-4bbf-b55a-7d31ba967b97",
                tracker_request_headers: {"host":"app-jphkab33wa-uc.a.run.app","accept-language":"","cache-control":"private,no-store","cdn-loop":"Fastly, Fastly","fastly-client":"1","fastly-client-ip":"62.133.61.131","fastly-ff":"s48hDkrIORDrAz3sjuyh5gIWcInqIjSROZ47KAY+w/I=!RTM!cache-rtm-ehrd2290042-RTM, s48hDkrIORDrAz3sjuyh5gIWcInqIjSROZ47KAY+w/I=!RTM!cache-rtm-ehrd2290050-RTM","fastly-orig-accept-encoding":"gzip, deflate, br","fastly-ssl":"1","fastly-temp-xff":"62.133.61.131, 62.133.61.131","pragma":"no-cache","referer":"https://www.lazarev.agency/","via":"1.1 Firebase Hosting","x-country-code":"NL","x-firebase-channel":"live","x-firebase-hosting-channel":"live","x-forwarded-for":"62.133.61.131,66.249.93.233","x-forwarded-host":"darkvisitors.com","x-forwarded-server":"cache-rtm-ehrd2290042-RTM","x-forwarded-url":"/tracker.js?project_key=471d95ab-345d-4bbf-b55a-7d31ba967b97","x-timer":"S1762658580.167655,VS0","x-varnish":"3992183026, 3026562573","accept":"*/*","user-agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2.1 Safari/605.1.15","x-cloud-trace-context":"4b0bff911c8641bb6280b7358b53c30c/654702535105941849","x-forwarded-proto":"https","traceparent":"00-4b0bff911c8641bb6280b7358b53c30c-0915f87ca6899159-00","forwarded":"for=\"66.249.93.233\";proto=https","accept-encoding":"br, gzip"},
                path: window.location.pathname,
                referrer: document.referrer != "" ? document.referrer : getUTMSource(),
                browser_session_id: getBrowserSessionID(),
                browser_screen: {
                    width: screen.width,
                    height: screen.height,
                    availWidth: screen.availWidth,
                    availHeight: screen.availHeight,
                    colorDepth: screen.colorDepth,
                    pixelDepth: screen.pixelDepth
                },
                browser_navigator: {
                    appCodeName: navigator.appCodeName,
                    appName: navigator.appName,
                    appVersion: navigator.appVersion,
                    cookieEnabled: navigator.cookieEnabled,
                    deviceMemory: navigator.deviceMemory,
                    hardwareConcurrency: navigator.hardwareConcurrency,
                    language: navigator.language,
                    languages: navigator.languages,
                    maxTouchPoints: navigator.maxTouchPoints,
                    onLine: navigator.onLine,
                    platform: navigator.platform,
                    product: navigator.product,
                    userAgent: navigator.userAgent,
                    userAgentData: navigator.userAgentData,
                    vendor: navigator.vendor,
                    webdriver: navigator.webdriver
                }
            })
        }).then(response => {
            console.log("Dark Visitors success: " + response)
        }).catch(error => {
            console.log("Dark Visitors failure: " + error)
        })
    }
    