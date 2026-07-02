const User = require('./User');
const Post = require('./Post');
const Comment = require('./Comment');

// User → Posts
User.hasMany(Post, { foreignKey: 'user_id', as: 'posts' });
Post.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Post → Comments
Post.hasMany(Comment, { foreignKey: 'post_id', as: 'commentaires' });
Comment.belongsTo(Post, { foreignKey: 'post_id', as: 'post' });

// User → Comments
User.hasMany(Comment, { foreignKey: 'user_id', as: 'comments' });
Comment.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = { User, Post, Comment };