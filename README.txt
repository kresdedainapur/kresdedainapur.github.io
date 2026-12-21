K.R.E.S D.Ed College, Ainapur — redesign preview
Open index.html to review. Upload the contents to a static web host to install.
Separate HTML pages, shared CSS and JavaScript, local images and documents.
Existing college page addresses are kept; features.html no longer shows template placeholder information.
The original first- and second-year PDFs, seven NCTE scans and seven Word files are unchanged.
The 2025–26 results display the supplied student portraits and marks. The full Kannada notice is not published.
Faculty and committee profiles are carried over from the source pending the updated names, titles and photographs.
The contact page uses direct call, email and directions links. It does not claim to send a message through a hosted form.
This redesign is staged separately; the existing live website has not been changed.

Design standard: docs/KRES-Website-Typography-and-Responsive-Design.md.
Load assets/design-system.css on every public page. It defines the shared
shell, Source font roles and responsive tokens. Existing page-specific CSS
is in the college-layout layer and keeps the artwork and other page details.
The self-hosted fonts include their OFL licenses. Generate the shared
masthead, banner and footer with the tools/render-*.cjs files.
