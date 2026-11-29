import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import { useMutation } from '@apollo/client';
import gql from 'graphql-tag';

import FadeInTransition from './transitions/FadeInTransition.jsx';
import Icon from './Icon.jsx';
import { ButtonTW } from './Button.jsx';

import { AuthContext } from '../context/auth';
import DeleteButton from './DeleteButton.jsx';
import InputField from './InputField.jsx';
import { DetailsText, Divider, SectionHeading, Surface, VerticalDivider } from './ui/index.js';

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
      <Surface>
        <div className="bg-surface flex flex-col items-start">
          <SectionHeading>{username}</SectionHeading>
          <DetailsText onClick={() => link && link()}>{moment(createdAt).fromNow()}</DetailsText>
          <Divider />
          <div className="flex flex-col bg-surface rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-start"><div className="text-xl leading-normal text-left">{body}</div></div>
          <Divider />
          <div className="flex justify-evenly overflow-auto w-full -mb-4">
            <ButtonTW variant="ghost" className="w-full h-10" onClick={likePost}>
              {likeCount}
              <Icon fill={liked ? 'red' : 'black'} icon="heart" />
            </ButtonTW>
            <VerticalDivider className="h-10 my-auto mx-0" />
            <ButtonTW variant="ghost" className="w-full h-10" onClick={() => setShowComments(!showComments)}>
              {commentCount}
              <Icon icon="comment" />
            </ButtonTW>
            {user && user.username === username && (
              <>
                <VerticalDivider className="h-10 my-auto mx-0" />
                  <DeleteButton postId={id} navigateBackCallback={navigateBackCallback} />
              </>)}
          </div>
          {user && showComments && (
            <>
              <Divider />
              <div className="items-start flex flex-col mt-5 w-full">
                <SectionHeading>Post a Comment</SectionHeading>
                <InputField name="comment" maxLength={250} onChange={setComment} placeholder="Add a comment..." value={comment} width="400px" />
                <ButtonTW variant="outline" className="mt-2.5" label="Submit" isDisabled={comment.trim() === ''} isLoading={isSubmittingComment} onClick={submitComment} />
              </div>
            </>
          )}
          {comments && showComments && comments.map(comment => {
            return (
              <div className="w-full" key={comment.id}>
                <Divider className="my-2.5" />
                <Surface>
                  <div className="bg-surface flex flex-col items-start">
                    <SectionHeading>{comment.username}</SectionHeading>
                    <DetailsText>{moment(comment.createdAt).fromNow()}</DetailsText>
                    <Divider />
                    <div className="flex flex-col bg-surface rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-start">{comment.body}</div>
                    {user && user.username === comment.username && (
                      <DeleteButton commentId={comment.id} postId={id} />
                    )}
                  </div>
                </Surface>
              </div>  
            )
          })}
        </div>
      </Surface>
    </FadeInTransition>
  )
}

export default PostCard;
