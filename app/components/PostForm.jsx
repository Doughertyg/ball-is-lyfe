import React, {useState} from 'react';
import { ButtonTW } from './Button.jsx';
import InputField from './InputField.jsx';
import gql from 'graphql-tag';
import { useMutation } from '@apollo/client';

import { FETCH_POSTS_QUERY } from '../../graphql/queries/graphql';
import { Divider, Surface } from './ui/index.js';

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
    <Surface className="h-[300px]">
      <div className="bg-surface flex flex-col items-start w-card">
        <h2>New Post</h2>
        <Divider className="my-2.5" />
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
        <Divider />
        <div className="py-3 px-2">
          <ButtonTW variant="outline" label="Post" onClick={createPost} />
        </div>
      </div>
    </Surface>
  )
}

export default PostForm;
