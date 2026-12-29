# Private meeting booking (HNI Connect)

`Code.gs` runs in the GoRealty Google account and creates the Google Meet or Zoom meeting, the calendar event, the Gmail
invite and the email to our inbox. A visitor on Zoom may leave the Gmail empty: they then get the link on the page only.
Google Meet needs the Gmail. The website only calls the script. Never put the Zoom keys in this repository: it is
public.

## 1. Google (signed in as the account that owns the meetings)

1. Open https://script.google.com and choose **New project**. Name it "GoRealty private meetings".
2. **Project Settings** (gear): tick **Show "appsscript.json" manifest file in editor**.
3. In the editor, replace the contents of `appsscript.json` and `Code.gs` with the two files in this folder. Save.
4. Choose the function `setUp`, press **Run** and allow the permissions. Google warns that the app is not verified,
   because it is your own script: **Advanced**, then **Go to GoRealty private meetings**.
5. **Deploy > New deployment > Web app**. Execute as **Me**, access **Anyone**. Copy the address ending in `/exec`.
   It is not a secret.

## 2. Zoom (free account)

1. Sign in at https://marketplace.zoom.us, open **Developers** and build a **Server-to-Server OAuth** app.
2. Under **Scopes**, add the one that creates meetings (`meeting:write:meeting:admin`). Then **Activate** the app.
3. In the Google script: **Project Settings > Script properties**, add `ZOOM_ACCOUNT_ID`, `ZOOM_CLIENT_ID` and
   `ZOOM_CLIENT_SECRET` from the app's credentials page.

## 3. Website

Put the `/exec` address in `bookingUrl` in `src/data/site.js`, or in `NEXT_PUBLIC_BOOKING_URL` to try it first. While
it is empty, Enquire now on HNI Connect opens the older form.

After changing `Code.gs`: **Deploy > Manage deployments > Edit > New version**, so the address stays the same.

To close a time, add any event with a time to the GoRealty calendar. The days and times on offer are in
`src/data/webinar.js`.
