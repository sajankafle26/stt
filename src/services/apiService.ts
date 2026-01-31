
import { COURSES, UPCOMING_BATCHES, INTERNSHIPS, PRODUCTS, BLOGS, TESTIMONIALS, VIDEO_COURSES } from '@/constants';
import { Course, UpcomingBatch, InternshipPosition, Product, Blog, Testimonial, VideoCourse, Partner } from '@/types';
 
export const apiService = {
  _data: null as any,

  async getFullData() {
    if (this._data) return this._data;
    try {
      // Simulate API delay
      await new Promise(r => setTimeout(r, 100));
      return { 
        courses: COURSES, 
        batches: UPCOMING_BATCHES, 
        internships: INTERNSHIPS, 
        products: PRODUCTS, 
        blogs: BLOGS, 
        testimonials: TESTIMONIALS, 
        partners: [], 
        videoCourses: VIDEO_COURSES 
      };
    } catch (err) {
      return { courses: COURSES, batches: UPCOMING_BATCHES };
    }
  },

  async getCourses(): Promise<Course[]> {
    return COURSES;
  },

  async getBatches(): Promise<UpcomingBatch[]> {
    return UPCOMING_BATCHES;
  },

  async getBlogs(): Promise<Blog[]> {
    return BLOGS;
  },

  async getPartners(): Promise<Partner[]> {
    return [];
  },

  async getTestimonials(): Promise<Testimonial[]> {
    return TESTIMONIALS;
  },

  async getVideoCourses(): Promise<VideoCourse[]> {
    return VIDEO_COURSES;
  },

  async getInternships(): Promise<InternshipPosition[]> {
    return INTERNSHIPS;
  },

  async getProducts(): Promise<Product[]> {
    return PRODUCTS;
  },

  async getEnrollments() {
    const stored = localStorage.getItem('sangalo_enrollments');
    return stored ? JSON.parse(stored) : [
      { _id: 'en-demo-1', studentName: 'Aayush Shrestha', courseTitle: 'MERN Stack Mastery', createdAt: new Date().toISOString(), status: 'Pending', email: 'aayush@example.com' }
    ];
  },

  async submitContact(data: any) {
    console.log("Contact submission intercepted:", data);
    return { success: true };
  },

  async submitEnrollment(data: any) {
    const enrollments = await this.getEnrollments();
    const newEnrollment = { 
      ...data, 
      _id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(), 
      status: 'Pending' 
    };
    localStorage.setItem('sangalo_enrollments', JSON.stringify([...enrollments, newEnrollment]));
    return { success: true, data: newEnrollment };
  },

  async login(credentials: any) {
    const { email, password, role } = credentials;
    // Premium Mock Authentication
    if (role === 'admin' && email === 'admin@sangalotech.com' && password === 'admin123') {
      return {
        success: true,
        token: 'sangalo-admin-token-xyz',
        user: { id: 'admin_1', name: 'Sanjay Admin', email, role, avatar: 'https://i.pravatar.cc/100?u=admin' }
      };
    }
    if (role === 'student' && password === 'student123') {
      return {
        success: true,
        token: 'sangalo-student-token-abc',
        user: { id: 'st_1', name: email.split('@')[0], email, role, avatar: 'https://i.pravatar.cc/100?u=student' }
      };
    }
    throw new Error('Invalid credentials. Hint: use admin@sangalotech.com / admin123');
  },

  // Mock saving methods for Dashboard
  async saveCourse(data: any) { return data; },
  async deleteCourse(id: string) { return { success: true }; },
  async saveBatch(data: any) { return data; },
  async deleteBatch(id: string) { return { success: true }; },
  
  // Fix: Added missing save and delete methods to resolve DashboardLayout errors
  async saveBlog(data: any) { return data; },
  async deleteBlog(id: string) { return { success: true }; },
  async saveTestimonial(data: any) { return data; },
  async deleteTestimonial(id: string) { return { success: true }; },
  async saveVideoCourse(data: any) { return data; },
  async deleteVideoCourse(id: string) { return { success: true }; },

  async deleteEnrollment(id: string) { 
    const enrollments = await this.getEnrollments();
    localStorage.setItem('sangalo_enrollments', JSON.stringify(enrollments.filter((e: any) => e._id !== id)));
    return { success: true }; 
  }
};
