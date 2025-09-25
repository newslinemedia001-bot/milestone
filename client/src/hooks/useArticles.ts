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

  const fetchArticles = async (category?: string) => {
    try {
      setLoading(true);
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

      setArticles(articlesData);
    } catch (error) {
      console.error('Error fetching articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllArticles = async () => {
    try {
      setLoading(true);
      const articlesRef = collection(db, 'articles');
      const q = query(articlesRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const articlesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      })) as Article[];

      setArticles(articlesData);
    } catch (error) {
      console.error('Error fetching all articles:', error);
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
