export type UserRole = 'brand' | 'writer';

export interface Profile {
    id: string;
    email: string;
    full_name: string;
    role: UserRole;
    avatar_url?: string;
    bio?: string;
    rating?: number;
    created_at: string;
}

export interface Brief {
    id: string;
    brand_id: string;
    product_name: string;
    product_url?: string;
    brief_description: string;
    budget: number;
    status: 'open' | 'closed';
    created_at: string;
    brand?: Profile;
}

export interface Submission {
    id: string;
    brief_id: string;
    writer_id: string;
    script_content: string;
    status: 'pending' | 'approved' | 'rejected' | 'paid';
    created_at: string;
    writer?: Profile;
    brief?: Brief;
}
