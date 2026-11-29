import React, {useState} from 'react';
import { getLegacyButtonClasses } from './Button.jsx';
import InputField from './InputField.jsx';
import gql from 'graphql-tag';
import { useMutation } from '@apollo/client';

import { FETCH_POSTS_QUERY } from '../../graphql/queries/graphql';

const CREATE_POST_MUTATION = gql`
  mutation createPost($body: String!) {
    createPost(body: $body) {
      id
      body 
      createdAt
      username
      likes {
        id
        username
        createdAt
      }
      likeCount
      comments {
        id
        body 
        username
        createdAt
      }
    }
  }
`;

function PostForm() {
  const [ postText, setPostText ] = useState('');
  const [createPost, { error }] = useMutation(CREATE_POST_MUTATION, {
    variables: { body: postText },
    update(proxy, result) {
      const data = proxy.readQuery({
        query: FETCH_POSTS_QUERY
      });
      const updatedPosts = {
        getPosts: [result.data.createPost, ...data.getPosts]
      };
      proxy.writeQuery({ query: FETCH_POSTS_QUERY, data: updatedPosts});
      setPostText('');
    }
  })

  return (
    <div className="max-w-[400px] bg-white border border-black/10 rounded-lg p-4 m-0 h-[300px]">
      <div className="bg-white flex flex-col items-start w-[400px]">
        <h2>New Post</h2>
        <div className="w-full h-0 border-t border-black/10 my-[10px]" />
        <InputField
          errors={error?.message}
          height="200px"
          maxLength={256}
          minLength={1}
          name="New Post"
          onChange={setPostText}
          placeholder="Create a new post..."
          width="400px"
          value={postText}
        />
        <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
        <div className="text-black no-underline py-3 px-2">
          <button {...getLegacyButtonClasses({})} onClick={createPost}>Post</button>
        </div>
      </div>
    </div>
  )
}

export default PostForm;
