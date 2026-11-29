const fs = require('fs');
const path = require('path');

const postsFilePath = path.join(__dirname, '..', 'src', 'data', 'posts.ts');
let postsContent = fs.readFileSync(postsFilePath, 'utf8');

const newPost = JSON.parse(fs.readFileSync(path.join(__dirname, 'new_post_object_14.json'), 'utf8'));

// Format the new post into TypeScript object syntax matching posts.ts
const postTs = `  {
    slug: ${JSON.stringify(newPost.slug)},
    title: ${JSON.stringify(newPost.title)},
    metaTitle: ${JSON.stringify(newPost.metaTitle)},
    subtitle: ${JSON.stringify(newPost.subtitle)},
    description: ${JSON.stringify(newPost.description)},
    category: ${JSON.stringify(newPost.category)},
    tags: ${JSON.stringify(newPost.tags)},
    readTime: ${JSON.stringify(newPost.readTime)},
    date: ${JSON.stringify(newPost.date)},
    coverImage: ${JSON.stringify(newPost.coverImage)},
    faq: ${JSON.stringify(newPost.faq, null, 10).replace(/^/gm, '    ').trim()},
    content: \`${newPost.content.replace(/`/g, '\\`').replace(/\${/g, '\\${')}\`
  },\n`;

const targetMatch = postsContent.match(/export const blogPosts:\s*BlogPost\[\]\s*=\s*\[\r?\n/);
if (!targetMatch) {
  console.error("Target regex not found in posts.ts");
  process.exit(1);
}

const target = targetMatch[0];
const updatedContent = postsContent.replace(target, target + postTs);
fs.writeFileSync(postsFilePath, updatedContent, 'utf8');
console.log("Successfully inserted new blog post 11 into src/data/posts.ts!");
