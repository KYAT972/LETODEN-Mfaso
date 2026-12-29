# LETODEN Mfaso

A shop calculator that keeps the books. It installs on the phone, works without internet, and sends records to the owner's own Google Sheet.

**Never put a shop link or an owner link in GitHub.** Those links open a shop's records.

## Part A. Put the app online (once)

1. On GitHub, create a **public** repository named `letoden-mfaso`.
2. Unzip the package. Choose **Add file > Upload files** and upload everything **inside** the folder, so that `index.html` is at the top level. Commit.
3. Go to **Settings > Pages**. Under Branch choose `main` and `/ (root)`, then Save.
4. After a few minutes the app is at `https://YOUR-GITHUB-NAME.github.io/letoden-mfaso/`

## Part B. Make the master Sheet (once)

1. In the LETODEN Google account, create a new Google Sheet named `LETODEN Mfaso master`.
2. Open **Extensions > Apps Script**. Delete what is there, paste all of `google-sheet/Code.gs`, and save.
3. Close the Sheet and open it again. A **LETODEN** menu appears.
4. Share the Sheet as **Anyone with the link: Viewer**.
5. Do **not** run the setup in the master, and never put a shop's records in it.

## Part C. Set up a shop (each shop)

Do this on a laptop, with the owner beside you. The owner types their own Google password. Never ask for it or write it down.

1. The owner signs in to their own Google account and opens the master Sheet link.
2. Choose **File > Make a copy** and name it after the shop. The script is copied too.
3. In the copy, choose **LETODEN > 1. Set up this shop**. Google asks for permission.
   Google may say the app is not verified. Explain to the owner that this is LETODEN's own script working on their own Sheet. If they agree, choose **Advanced**, then continue. Run the menu item again if nothing happens.
4. Choose **Extensions > Apps Script > Deploy > New deployment > Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy, then copy the **Web app URL** (it ends with `/exec`)
5. Open that URL in the browser. It should say `LETODEN Mfaso is working for:` and the shop name.
6. In the Sheet, choose **LETODEN > 2. Show the shop links** and paste the URL. You get two links:
   - **Shop phone link**: for workers. It can only send records.
   - **Owner phone link**: for the owner only. It shows sales and profit.

"Anyone" lets the phone send records without a Google sign-in. The secret code in each link is what protects the shop, so treat the links like keys.

## Part D. Install on the phones

1. Open the app address. Android: use Chrome, then **Install**. iPhone: use Safari, then **Share > Add to Home Screen**.
2. Open the app from its **new icon**.
3. Paste the shop link (workers) or the owner link (owner). The owner chooses a PIN.
4. Make a test sale, look for it in the Sheet's **Records** page, then cancel it on the phone.

If the owner also sells on the same phone, use the owner link there. The PIN hides the owner's page from workers.

## Updating the app

Replace `index.html` in GitHub with the new one. Phones fetch it when they have internet and switch over when nobody is typing. Do not rename the repository after shops have installed the app.

Changes to `Code.gs` do **not** reach shops by themselves. In each shop's Sheet, paste the new code, then use **Deploy > Manage deployments > Edit > New version**, which keeps the same links.

## When something goes wrong

| What you see | What to do |
|---|---|
| No internet, some saved on this phone | Nothing. They are sent when internet returns and the app is open. |
| Could not reach the Sheet | Check the internet, then check that access is set to **Anyone**. |
| This shop link no longer works | Paste the newest link from the Sheet. |
| A phone is lost | Choose **LETODEN > Make new links** and connect the other phones again. |
| Owner forgot the PIN | On the PIN screen, choose **Forgot PIN?** and paste the owner link. |

## Good to know

- Records wait on the phone until they are sent. If the phone is lost, or its browser data is cleared, before then, those records are lost. Open the app with internet at least once a day.
- Moving the app to another web address later means installing it again on each phone. Send all records first.
- Profit is an estimate based on the buying cost in Settings.
- `outfit.woff2` is the Outfit font, copyright 2021 The Outfit Project Authors, SIL Open Font License 1.1 (https://scripts.sil.org/OFL).
