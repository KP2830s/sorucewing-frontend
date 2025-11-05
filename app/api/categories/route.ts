import { NextResponse } from 'next/server';

// This is a placeholder API - replace with your actual data source
const categories = [
  {
    id: 1,
    title: "Raw Materials",
    description: "High-grade materials across categories including metals, plastics, and composites.",
    image: "/images/categories/raw-materials.jpg"
  },
  {
    id: 2,
    title: "Tools & Equipment",
    description: "Industry-standard tools for every project, from hand tools to power equipment.",
    image: "/images/categories/tools.jpg"
  },
  {
    id: 3,
    title: "Packaging",
    description: "Secure packaging solutions tailored to protect and present your products.",
    image: "/images/categories/packaging.jpg"
  },
  {
    id: 4,
    title: "Consulting",
    description: "Expert material selection and procurement advice for optimal results.",
    image: "/images/categories/consulting.jpg"
  }
];

export async function GET() {
  // Add artificial delay to simulate real API
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return the categories
  return NextResponse.json(categories);
}