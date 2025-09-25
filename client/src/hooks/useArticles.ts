import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  Timestamp 
} from 'firebase/firestore';
import { Article, CreateArticleData } from '@/types/article';

export const useArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [firebaseUnavailable, setFirebaseUnavailable] = useState(false);

  // Sample articles for demo/fallback purposes
  const sampleArticles: Article[] = [
    {
      id: 'sample-1',
      title: 'Milestone Institute Launches New Digital Learning Platform',
      content: '<p>We are excited to announce the launch of our comprehensive digital learning platform, designed to enhance educational experiences for all students. This innovative platform combines interactive learning modules with real-time collaboration tools.</p><p>The platform features include virtual classrooms, interactive assignments, progress tracking, and seamless communication between students and faculty.</p>',
      excerpt: 'Milestone Institute announces the launch of an innovative digital learning platform to enhance student education with interactive modules and collaboration tools.',
      category: 'education' as const,
      featuredImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop&crop=center',
      author: 'Dr. Sarah Wachira',
      createdAt: new Date('2024-09-20'),
      updatedAt: new Date('2024-09-20'),
      published: true
    },
    {
      id: 'sample-2',
      title: 'Students Excel in National Science Competition',
      content: '<p>Our students have once again demonstrated excellence by winning top positions in the National Science Competition. Three teams from Milestone Institute secured first, second, and third positions respectively.</p><p>The competition focused on innovative solutions to environmental challenges, and our students presented groundbreaking projects on renewable energy and waste management.</p>',
      excerpt: 'Milestone Institute students achieve top three positions in the National Science Competition with innovative environmental projects.',
      category: 'achievements' as const,
      featuredImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=400&fit=crop&crop=center',
      author: 'Prof. James Mburu',
      createdAt: new Date('2024-09-18'),
      updatedAt: new Date('2024-09-18'),
      published: true
    },
    {
      id: 'sample-3',
      title: 'Community Outreach Program: Empowering Local Schools',
      content: '<p>Our community outreach program continues to make significant impact in local schools. This month, we provided educational resources and teacher training to five primary schools in the region.</p><p>The program includes donations of books, computers, and educational materials, as well as professional development workshops for teachers.</p>',
      excerpt: 'Milestone Institute extends support to local primary schools through educational resources and teacher training programs.',
      category: 'community' as const,
      featuredImage: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&h=400&fit=crop&crop=center',
      author: 'Ms. Grace Njoki',
      createdAt: new Date('2024-09-15'),
      updatedAt: new Date('2024-09-15'),
      published: true
    },
    {
      id: 'sample-4',
      title: 'Annual Education Excellence Awards Ceremony',
      content: '<p>Join us for the Annual Education Excellence Awards Ceremony on October 15th, 2024. This prestigious event celebrates outstanding achievements in education and recognizes exceptional students, faculty, and staff.</p><p>The ceremony will feature keynote speeches from education leaders, award presentations, and cultural performances by our talented students.</p>',
      excerpt: 'Save the date for our Annual Education Excellence Awards Ceremony celebrating outstanding achievements in education.',
      category: 'events' as const,
      featuredImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=400&fit=crop&crop=center',
      author: 'Events Committee',
      createdAt: new Date('2024-09-12'),
      updatedAt: new Date('2024-09-12'),
      published: true
    }
  ];

  const fetchArticles = async (category?: string) => {
    try {
      setLoading(true);
      
      // Short-circuit if Firebase is known to be unavailable
      if (firebaseUnavailable) {
        const filteredSamples = category 
          ? sampleArticles.filter(article => article.category === category)
          : sampleArticles;
        setArticles(filteredSamples);
        return;
      }
      
      // Try to fetch from Firebase first
      const articlesRef = collection(db, 'articles');
      
      let q = query(
        articlesRef,
        where('published', '==', true),
        orderBy('createdAt', 'desc')
      );

      if (category) {
        q = query(
          articlesRef,
          where('published', '==', true),
          where('category', '==', category),
          orderBy('createdAt', 'desc')
        );
      }

      const querySnapshot = await getDocs(q);
      const articlesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      })) as Article[];

      // If we successfully fetched articles from Firebase, use them
      if (articlesData.length > 0) {
        setArticles(articlesData);
      } else {
        // Fall back to sample articles if no data found
        const filteredSamples = category 
          ? sampleArticles.filter(article => article.category === category)
          : sampleArticles;
        setArticles(filteredSamples);
      }
    } catch (error: any) {
      // Check if it's a Firebase precondition error and mark Firebase as unavailable
      if (error?.code === 'failed-precondition' || error?.code === 'permission-denied') {
        console.warn('Firebase unavailable, using fallback data');
        setFirebaseUnavailable(true);
      } else {
        console.error('Error fetching articles:', error);
      }
      
      // Fall back to sample articles on error
      const filteredSamples = category 
        ? sampleArticles.filter(article => article.category === category)
        : sampleArticles;
      setArticles(filteredSamples);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllArticles = async () => {
    try {
      setLoading(true);
      
      // Short-circuit if Firebase is known to be unavailable
      if (firebaseUnavailable) {
        setArticles(sampleArticles);
        return;
      }
      
      // Try to fetch from Firebase first
      const articlesRef = collection(db, 'articles');
      const q = query(articlesRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const articlesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      })) as Article[];

      // If we successfully fetched articles from Firebase, use them
      if (articlesData.length > 0) {
        setArticles(articlesData);
      } else {
        // Fall back to sample articles if no data found
        setArticles(sampleArticles);
      }
    } catch (error: any) {
      // Check if it's a Firebase precondition error and mark Firebase as unavailable
      if (error?.code === 'failed-precondition' || error?.code === 'permission-denied') {
        console.warn('Firebase unavailable, using fallback data');
        setFirebaseUnavailable(true);
      } else {
        console.error('Error fetching all articles:', error);
      }
      
      // Fall back to sample articles on error
      setArticles(sampleArticles);
    } finally {
      setLoading(false);
    }
  };

  const createArticle = async (articleData: CreateArticleData) => {
    try {
      const docRef = await addDoc(collection(db, 'articles'), {
        ...articleData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating article:', error);
      throw error;
    }
  };

  const updateArticle = async (id: string, articleData: Partial<CreateArticleData>) => {
    try {
      const docRef = doc(db, 'articles', id);
      await updateDoc(docRef, {
        ...articleData,
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error updating article:', error);
      throw error;
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
    } catch (error) {
      console.error('Error deleting article:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return {
    articles,
    loading,
    fetchArticles,
    fetchAllArticles,
    createArticle,
    updateArticle,
    deleteArticle,
  };
};
