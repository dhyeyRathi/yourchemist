/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        "secondary-muted": "var(--color-secondary-muted)",
        "primary-muted": "var(--color-primary-muted)",
        "dark-purple": "var(--color-dark-purple)"
      },
      fontFamily: {
        agenda: ['"agenda-one"', "sans-serif"],
        acumin: ['var(--font-acumin), "sans-serif"']
      },
      boxShadow: {
        "yc-sm": "0px 4px 6px rgba(65, 65, 65, 0.08)",
        "yc-md": "0px 10px 10px rgba(13, 30, 58, 0.03)",
        "yc-header": "0px 24px 250px rgba(250, 174, 67, 0.05), 0px 12.0117px 250px rgba(250, 174, 67, 0.05), 0px 7.2353px 150.735px rgba(250, 174, 67, 0.0325794), 0px 4.63676px 96.5991px rgba(250, 174, 67, 0.0285447), 0px 3.00517px 62.6078px rgba(250, 174, 67, 0.025), 0px 1.89172px 39.4109px rgba(250, 174, 67, 0.0214553), 0px 1.08691px 22.644px rgba(250, 174, 67, 0.0174206), 0px 0.478378px 9.96621px rgba(250, 174, 67, 0.0119834);"
      },
      dropShadow: {
        'custom': '0px 16.1816px 51.781px rgba(0, 0, 0, 0.0519173)',
      },
      fontSize: {
        14: "var(--font-14)",
        16: "var(--font-16)",
        18: "var(--font-18)",
        20: "var(--font-20)",
        24: "var(--font-24)",
        36: "var(--font-36)",
      },
    },
  },
  plugins: [],
}




