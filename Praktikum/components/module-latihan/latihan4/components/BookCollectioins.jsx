import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { styles } from './StyleApps';

const BookCollections = ({ books }) => {
  const sortedBooks = [...books].sort((a, b) => b.id - a.id);

  return (
    <View style={styles.container_book_collections}>
      <View style={styles.h_container}>
        <Text style={styles.container_book_collections_title}>Book Collection</Text>
        <TouchableOpacity>
          <Text style={styles.sub_title}>See All</Text>
        </TouchableOpacity>
      </View>
      <BookList books={sortedBooks} />
    </View>
  );
};

const BookList = ({ books }) => {
  return (
    <View style={styles.book_grid}>
      {books.map((book) => (
        <TouchableOpacity key={book.id} style={[styles.book_card, styles.shadow]}>
          <BookItemImg book={book} />
          <BookItemContent book={book} />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const BookItemImg = ({ book }) => {
  return (
    <View>
      <Image source={book.img} style={styles.book_card_img} />
      {!book.is_free && (
        <View style={styles.circle_premium_small}>
          <AntDesign name="crown" size={14} color="#fff" />
        </View>
      )}
    </View>
  );
};

const BookItemContent = ({ book }) => {
  return (
    <View style={{ padding: 12 }}>
      <Text style={styles.book_card_title} numberOfLines={2} ellipsizeMode="tail">
        {book.title}
      </Text>
      <Text style={styles.book_card_author} numberOfLines={1}>
        {book.author}
      </Text>
      <View style={styles.book_card_footer}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <AntDesign name="star" size={12} color="#e8ab30" />
          <Text style={styles.book_card_rating}>{book.rating}</Text>
        </View>
        <Text style={styles.book_card_views}>{book.views} views</Text>
      </View>
    </View>
  );
};

export default BookCollections;