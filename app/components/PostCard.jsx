import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import { useMutation } from '@apollo/client';
import gql from 'graphql-tag';

import FadeInTransition from './transitions/FadeInTransition.jsx';
import Icon from './Icon.jsx';
import Button from './Button.jsx';

import { AuthContext } from '../context/auth';
import DeleteButton from './DeleteButton.jsx';
import InputField from './InputField.jsx';

const LIKE_POST_MUTATION = gql`
  mutation likePost($postId: ID!) {
    likePost(postId: $postId) {
      id
      likes {
        id
        username
      }
      likeCount
    }
  }
`;

const SUBMIT_COMMENT_MUTATION = gql`
  mutation($postId: ID!, $body: String!) {
    createComment(postId: $postId, body: $body) {
      id
      comments {
        id
        body 
        createdAt
        username
      }
      commentCount
    }
  }
`;

function PostCard({ post: { body, createdAt, id, username, likeCount, comments, commentCount, likes }, link, navigateBackCallback }) {
  const { user } = useContext(AuthContext);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);
  useEffect(() => {
    console.log('useEffect likes run');
    if (user && likes?.find(like => like.username === user.username)) {
      setLiked(true);
    } else {
      setLiked(false);
    }
  }, [user, likes]);

  const [likePost] = useMutation(LIKE_POST_MUTATION, {
    variables: { postId: id}
  })

  const [submitComment, { loading: isSubmittingComment }] = useMutation(SUBMIT_COMMENT_MUTATION, {
    update() {
      setComment('');
    },
    variables: {
      postId: id,
      body: comment
    }
  })

  return (
    <FadeInTransition>
      <div className="max-w-[400px] bg-white border border-black/10 rounded-lg p-4 m-0">
        <div className="bg-white flex flex-col items-start">
          <div className="text-base font-semibold m-0">{username}</div>
          <div className="text-xs font-light text-[#696969] overflow-auto cursor-pointer hover:text-[#008080]" onClick={() => link && link()}>{moment(createdAt).fromNow()}</div>
          <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
          <div className="flex flex-col bg-white rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-start"><div className="text-xl text-left">{body}</div></div>
          <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
          <div className="flex justify-evenly overflow-auto w-full -mb-4">
            <Button border="none" margin="0" onClick={likePost} width="100%">
              {likeCount}
              <Icon fill={liked ? 'red' : 'black'} icon="heart" />
            </Button>
            <div className="w-0 border-r border-black/10 h-10 my-auto mx-0" />
            <Button border="none" margin="0" onClick={() => setShowComments(!showComments)} width="100%">
              {commentCount}
              <Icon icon="comment" />
            </Button>
            {user && user.username === username && (
              <>
                <div className="w-0 border-r border-black/10 h-10 my-auto mx-0" />
                  <DeleteButton postId={id} navigateBackCallback={navigateBackCallback} />
              </>)}
          </div>
          {user && showComments && (
            <>
              <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
              <div className="items-start flex flex-col mt-5 w-full">
                <div className="text-base font-semibold m-0">Post a Comment</div>
                <InputField name="comment" maxLength={250} onChange={setComment} placeholder="Add a comment..." value={comment} width="400px" />
                <Button label="Submit" isDisabled={comment.trim() === ''} isLoading={isSubmittingComment} marginTop="10px" onClick={submitComment} />
              </div>
            </>
          )}
          {comments && showComments && comments.map(comment => {
            return (
              <div className="w-full" key={comment.id}>
                <div className="w-full h-0 border-t border-black/10 my-[10px]" />
                <div className="max-w-[400px] bg-white border border-black/10 rounded-lg p-4 m-0">
                  <div className="bg-white flex flex-col items-start">
                    <div className="text-base font-semibold m-0">{comment.username}</div>
                    <div className="text-xs font-light text-[#696969] overflow-auto">{moment(comment.createdAt).fromNow()}</div>
                    <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
                    <div className="flex flex-col bg-white rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-start">{comment.body}</div>
                    {user && user.username === comment.username && (
                      <DeleteButton commentId={comment.id} postId={id} />
                    )}
                  </div>
                </div>
              </div>  
            )
          })}
        </div>
      </div>
    </FadeInTransition>
  )
}

export default PostCard;
