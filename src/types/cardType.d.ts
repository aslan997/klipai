export interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

export interface CardData {
  title: string;
  imageUrl: string;
  showAddIcon: boolean;
  isFeatured: boolean;
}
