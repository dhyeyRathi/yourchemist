

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourchemist-gamma.vercel.app/';

export async function GET() {


  const content = `# Your Chemist Pharmacy

> Your CHemist is an independent pharmacy group across South East England providing NHS prescriptions, clinical advice, and pharmacy services.

## Main Pages
- [Home](${baseUrl}/)

`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
