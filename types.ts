export interface TherapistCard {
  name: string;
  specialty: string;
  image: string;
}

export interface Therapist {
  name: string;
  image: string;
}

export interface Review {
  platform: string;
  rating: number;
  text: string;
  author: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface ComparisonFeature {
  label: string;
  values: {
    counsel: boolean;
    others: boolean;
    in_person: boolean;
  };
}

export interface Testimonial {
  text: string;
  author: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}
