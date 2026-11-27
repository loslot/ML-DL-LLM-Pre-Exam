import { Lesson, Q } from './types'

/* ---------------------------------------------------------------
   HOW TO ADD QUESTIONS (max 60 per lesson is fine, add as many as you like)
   Inside a lesson's list use one of these helpers:
     tf("statement", true|false, "why")
     mcq("question", ["A","B","C","D"], correctIndex, "why")
     fib("Text with ___ blanks", [["accepted1","accepted2"], ["blank2"]], "why")
     qa("question", "model answer", "why")
     ex("exercise", "worked solution", "calc" | "code", "why")
---------------------------------------------------------------- */

export const LESSONS: Lesson[] = [
  { id: 'nn', title: 'Neural Networks from Scratch (+ XOR NumPy / PyTorch)', kh: 'L01' },
  { id: 'fe', title: 'Feature Engineering and Pipelines', kh: 'L02' },
  { id: 'km', title: 'Unsupervised Learning, k-Means, PCA and Anomaly Detection', kh: 'L02' },
  { id: 'cnn', title: 'CNNs and Transfer Learning', kh: 'L03' },
  { id: 'emb', title: 'Embeddings and Semantic Search', kh: 'L03' },
  { id: 'tr', title: 'Transformers, Fine-tuning and Prompting', kh: 'L03' },
  { id: 'llm', title: 'LLMs in Depth (tokens, context, temperature, cost)', kh: 'L04' },
  { id: 'pe', title: 'Prompt Engineering (few-shot, CoT, JSON, hallucination)', kh: 'L04' },
  { id: 'api', title: 'LLM APIs for Developers (streaming, errors, rate limits)', kh: 'L04' },
  { id: 'aif', title: 'Building an AI Feature (streaming UI, feedback, fallbacks)', kh: 'L04' },
  { id: 'oss', title: 'Open-Source and Local Models (Hugging Face, Ollama)', kh: 'L04' },
]

import { mk } from './mk'
import { nnX } from './extra/nn'
import { feX } from './extra/fe'
import { kmX } from './extra/km'
import { cnnX } from './extra/cnn'
import { embX } from './extra/emb'
import { trX } from './extra/tr'
import { llmX } from './extra/llm'
import { peX } from './extra/pe'
import { apiX } from './extra/api'
import { aifX } from './extra/aif'
import { ossX } from './extra/oss'

/* ===================== 1. Neural Networks from Scratch ===================== */
const A = mk('nn')
const nn: Q[] = [
  A.tf('A single layer of neurons (no hidden layer) can learn the XOR function.', false, 'Minsky and Papert (1969) showed no single straight line separates XOR. A hidden layer is needed.'),
  A.tf('Without an activation function, two stacked layers still behave like one straight line.', true, 'w2(w1x+b1)+b2 = (w2w1)x + (w2b1+b2), which is again a line.'),
  A.tf('Sigmoid outputs values between -1 and 1.', false, 'Sigmoid gives 0 to 1. Tanh gives -1 to 1.'),
  A.tf('One epoch means the network has seen every training example once.', true),
  A.tf('In the XOR NumPy program, full-batch training means 1 update per epoch.', true, 'All 4 examples form one batch.'),
  A.mcq('Which activation is used at the output of a yes/no network?', ['ReLU', 'Sigmoid', 'Tanh', 'GELU'], 1, 'Sigmoid squeezes the output to 0..1, a probability.'),
  A.mcq('A 2 -> 4 -> 1 network has how many learnable parameters?', ['8', '12', '17', '20'], 2, 'Hidden: 2x4+4 = 12. Output: 4x1+1 = 5. Total 17.'),
  A.mcq('Sigmoid + cross-entropy makes the output gradient simply:', ['dz2 = a2 * y', 'dz2 = a2 - y', 'dz2 = y - a2^2', 'dz2 = 1 - a2'], 1, 'The a(1-a) terms cancel, so dz2 = a2 - y.'),
  A.mcq('A network that answers 0.5 for everything has a cross-entropy loss of about:', ['0', '0.25', '0.693', '1'], 2, 'ln 2 = 0.693. It means nothing has been learned yet.'),
  A.mcq('The learning rate is far too large. What usually happens?', ['Training is slow but safe', 'The loss explodes', 'Weights stop changing', 'Accuracy is perfect'], 1, 'w jumps past the minimum back and forth and the loss grows.'),
  A.fib('z = x1w1 + x2w2 + x3w3 + ___ ; then a = f(z).', [['bias', 'b']]),
  A.fib('Weight update rule: new w = old w - ___ x gradient.', [['learning rate', 'lr', 'rate']]),
  A.fib('Backpropagation computes every ___ working backward from the loss.', [['gradient', 'gradients']]),
  A.qa('Why does XOR need a hidden layer?', 'XOR is not linearly separable: no single straight line separates the 1s from the 0s.\nA network without a hidden layer can only draw one straight decision line.\nThe hidden layer uses a non-linear activation (tanh) to transform the inputs.\nIn the new hidden space, the points become separable by one line.\nThe output layer then draws that line, so the network can solve XOR.'),
  A.qa('Explain the difference between a parameter and a hyperparameter.', 'Parameters are the weights and biases that the network learns during training.\nHyperparameters are settings chosen by us before training starts.\nExamples of hyperparameters: learning rate, hidden size, number of epochs, batch size.\nParameters are updated by gradient descent; hyperparameters are tuned by experiments on the validation set.'),
  A.qa('Describe the 4-step learning loop.', '1) Predict (forward pass).\n2) Compute the loss.\n3) Compute gradients (backpropagation).\n4) Update weights: new = old - rate x gradient. Repeat many times.'),
  A.ex('x = [2, 3, 4], w = [0.5, 0.2, 0.8], b = 1, activation ReLU. Find the output. Then find it again if b = -6.', 'z = 2(0.5)+3(0.2)+4(0.8)+1 = 1+0.6+3.2+1 = 5.8, ReLU = 5.8.\nWith b = -6: z = 4.8-6 = -1.2, ReLU(-1.2) = 0.'),
  A.ex('With x=[2,3,4], w2=0.2, w3=0.8, b=1, what w1 makes z exactly 6.8?', '2*w1 + 0.6 + 3.2 + 1 = 6.8  ->  2*w1 = 2  ->  w1 = 1.'),
  A.ex('Gradient descent on loss=(2w-8)^2, gradient = 4(2w-8), start w=1, learning rate 0.05. Find w after one step.', 'gradient at w=1: 4(2-8) = -24.\nnew w = 1 - 0.05 x (-24) = 1 + 1.2 = 2.20'),
  A.ex('60,000 images, batch size 64, 10 epochs. How many forward+backward runs?', 'Batches per epoch = ceil(60000/64) = 938.\nRuns = 938 x 10 = 9,380.'),
  A.ex('One sigmoid neuron: x=1.5, y=1, w=0.8, b=-0.2, lr=0.1. Compute y_hat and the new w.', 'z = 0.8(1.5)-0.2 = 1.0, y_hat = sigmoid(1) = 0.731.\ndz = y_hat - y = -0.269, dw = dz x 1.5 = -0.403.\nnew w = 0.8 - 0.1(-0.403) = 0.840.'),
  A.ex('Write the NumPy forward pass for the 2->4->1 XOR network (tanh hidden, sigmoid output).', `z1 = X @ W1 + b1\na1 = np.tanh(z1)\nz2 = a1 @ W2 + b2\na2 = sigmoid(z2)   # sigmoid = 1/(1+np.exp(-x))`, 'code'),
  A.ex('Write the NumPy backpropagation lines for the XOR network.', `dz2 = a2 - y\ndW2 = (a1.T @ dz2) / len(X)\ndb2 = np.mean(dz2, axis=0, keepdims=True)\nda1 = dz2 @ W2.T\ndz1 = da1 * (1 - a1**2)   # tanh derivative\ndW1 = (X.T @ dz1) / len(X)\ndb1 = np.mean(dz1, axis=0, keepdims=True)`, 'code'),
  A.ex('Build the same 2->4->1 network in PyTorch and write one training step.', `model = nn.Sequential(nn.Linear(2,4), nn.Tanh(), nn.Linear(4,1), nn.Sigmoid())\nloss_function = nn.BCELoss()\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\n\npredictions = model(X)\nloss = loss_function(predictions, y)\noptimizer.zero_grad()\nloss.backward()\noptimizer.step()`, 'code', 'zero_grad -> backward -> step is the PyTorch version of gradients + update.'),
]

/* ===================== 2. Feature Engineering and Pipelines ===================== */
const B = mk('fe')
const fe: Q[] = [
  B.tf('One-Hot Encoding creates one binary column per category.', true),
  B.tf('Decision Trees and Random Forests usually need feature scaling.', false, 'Splits use thresholds, not distances.'),
  B.tf('Min-Max scaling maps values to a fixed range, usually 0 to 1.', true),
  B.tf('Robust Scaling uses the mean and standard deviation.', false, 'It uses the median and IQR, so it handles outliers better.'),
  B.tf('Pearson correlation captures only linear relationships and does not prove causation.', true),
  B.tf('Target (mean) encoding works well for high-cardinality features.', true),
  B.mcq('Which encoding keeps the natural order, e.g. Small < Medium < Large?', ['One-Hot', 'Ordinal', 'Hash', 'Frequency'], 1),
  B.mcq('Which model is most sensitive to feature scale?', ['Random Forest', 'Decision Tree', 'K-Nearest Neighbors', 'Gradient-Boosted Trees'], 2, 'KNN and k-Means use distances, so big-range features dominate.'),
  B.mcq('Which scaler is the best choice when the data has strong outliers?', ['Min-Max', 'Standard', 'Absolute Max', 'Robust'], 3),
  B.mcq('A dummy variable is like one-hot encoding but:', ['adds a column', 'drops one column', 'uses the mean', 'hashes the value'], 1, 'Dropping one column removes redundant information.'),
  B.fib('Standardization gives features mean ___ and variance ___.', [['0', 'zero'], ['1', 'one']]),
  B.fib('Cardinality means the number of ___ values in a feature.', [['unique', 'distinct']]),
  B.fib('RFE with cross-validation is called ___.', [['rfecv']]),
  B.qa('List the steps of a feature engineering pipeline.', '1) Data collection and preprocessing: clean, scale and encode the data.\n2) Feature transformation and feature creation: build more useful inputs.\n3) Feature selection: keep only the most useful features.\n4) Model training: fit the model on the prepared features.\n5) Evaluation and deployment: test on unseen data, then release the model.'),
  B.qa('How can we handle missing values?', 'Remove the row or column if it is not essential or has too many gaps.\nImpute numeric features with the mean or median (median when the data is skewed).\nImpute categorical features with the mode (the most frequent value).\nEstimate the value from other related features when possible.\nNever fill randomly, because it lowers data quality.'),
  B.qa('Name 4 feature selection methods.', 'Correlation analysis: keep features strongly related to the target (filter method).\nFeature importance: rank features using a trained model such as Random Forest.\nRecursive Feature Elimination (RFE): repeatedly remove the weakest feature (wrapper method).\nL1 regularization (Lasso): shrinks weak coefficients to zero (embedded method).'),
  B.ex('Min-Max scale salary = [1000, 2000, 3000, 4000, 5000]. What is the scaled value of 3000?', '(3000-1000)/(5000-1000) = 2000/4000 = 0.5'),
  B.ex('Absolute Max scale [1000, 2000, -3000, 4000, -5000]. What is 4000 scaled?', 'abs max = 5000, so 4000/5000 = 0.8 (all values fall in -1..1).'),
  B.ex('Target-encode City with Purchased: PP=[1,1,1], SR=[0,1,0], Battambang=[0,1].', 'Mean per city: Phnom Penh = 1.0, Siem Reap = 0.333, Battambang = 0.5.'),
  B.ex('Frequency-encode city = [PP, SR, PP, BTB, PP, SR] (relative frequency).', 'PP = 3/6 = 0.5, SR = 2/6 = 0.333, BTB = 1/6 = 0.167.'),
  B.ex('Write sklearn code to one-hot encode all object columns of df.', `cols = df.select_dtypes(include=['object']).columns\nencoder = OneHotEncoder(sparse_output=False)\nenc = encoder.fit_transform(df[cols])\nenc_df = pd.DataFrame(enc, columns=encoder.get_feature_names_out(cols))\nfinal = pd.concat([df.drop(columns=cols), enc_df], axis=1)`, 'code'),
  B.ex('Clean messy data: drop duplicates, trim + title-case City, mark Age outside 0-110 as NaN, fill with median.', `df = df.drop_duplicates().copy()\ndf['City'] = df['City'].str.strip().str.title()\ndf.loc[~df['Age'].between(0, 110), 'Age'] = float('nan')\ndf['Age'] = df['Age'].fillna(df['Age'].median())`, 'code'),
  B.ex('Write code to flag income outliers with the IQR method.', `Q1 = income.quantile(0.25)\nQ3 = income.quantile(0.75)\nIQR = Q3 - Q1\nlower = Q1 - 1.5 * IQR\nupper = Q3 + 1.5 * IQR\noutliers = df[(df['Monthly_Income'] < lower) | (df['Monthly_Income'] > upper)]`, 'code'),
]

/* ===================== 3. Unsupervised, k-Means, PCA, Anomaly ===================== */
const C = mk('km')
const km: Q[] = [
  C.tf('k-Means is a supervised learning algorithm.', false, 'It works on unlabeled data.'),
  C.tf('When K increases, WCSS usually decreases or stays the same.', true),
  C.tf('PCA simply selects 2 of the original features.', false, 'It builds NEW features (principal components) by combining the originals.'),
  C.tf('Accuracy alone is a good metric for fraud detection.', false, 'Data is imbalanced: predicting everything legitimate can reach 99% accuracy and miss every fraud.'),
  C.tf('Features should be standardized before PCA.', true),
  C.mcq('Which is NOT a type of unsupervised learning?', ['Clustering', 'Regression', 'Dimensionality reduction', 'Anomaly detection'], 1),
  C.mcq('In k-Means, the centroid is updated as:', ['the median of its points', 'the mean of its points', 'a random point', 'the farthest point'], 1),
  C.mcq('The Elbow Method picks K where:', ['WCSS is zero', 'WCSS is highest', 'the curve bends and gains slow down', 'K equals the data size'], 2),
  C.mcq('Precision answers which question?', ['How many real frauds were found?', 'Of the flagged transactions, how many are truly fraud?', 'How many legit were flagged?', 'How many rows exist?'], 1),
  C.fib('k-Means initialization methods: Random and ___.', [['k-means++', 'kmeans++']]),
  C.fib('WCSS stands for Within-Cluster Sum of ___.', [['squares']]),
  C.fib('Recall = TP / (TP + ___).', [['fn', 'false negative', 'false negatives']]),
  C.qa('List the steps of the k-Means algorithm.', '1) Choose K.\n2) Initialize centroids.\n3) Assign each point to its nearest centroid.\n4) Update each centroid to the mean of its points.\n5) Repeat until assignments stop changing.'),
  C.qa('Compare Anomaly Detection and Outlier Detection.', 'An anomaly is behavior that differs from what is expected in context, e.g. a card used in two countries minutes apart.\nAn outlier is a value far from the others, e.g. 5000 when most values are 5-50.\nAnomaly methods: Isolation Forest, LOF, autoencoder.\nOutlier methods: Z-score, IQR, modified Z-score, Grubbs test.'),
  C.qa('Discuss the trade-off between keeping fewer and more principal components.', 'Fewer components give smaller, faster and easier-to-visualize data.\nBut fewer components may discard useful variance (information).\nMore components preserve more variance and detail.\nBut more components give less compression and slower training.\nChoose the number using explained variance, for example keep 90-95%.'),
  C.ex('Customers spend X = [10, 12, 70]. Compute WCSS for K = 1, 2, 3.', 'K=1: mean 30.67, WCSS = 20.67^2+18.67^2+39.33^2 = 2322.7.\nK=2: {10,12} centroid 11 -> 1+1 = 2; {70} -> 0. WCSS = 2.\nK=3: every point is its own centroid, WCSS = 0. Elbow at K = 2.'),
  C.ex('Precision = 80%, Recall = 90%. Compute the F1-score.', 'F1 = 2PR/(P+R) = 2(0.8)(0.9)/(1.7) = 1.44/1.7 = 0.8471 = 84.71%'),
  C.ex('1,000 legitimate transactions, 50 flagged as fraud. Compute the False Positive Rate.', 'FPR = FP/(FP+TN) = 50/1000 = 5%'),
  C.ex('PCA explained variance ratios are PC1 = 60%, PC2 = 30%, PC3 = 10%. How much variance is kept with 2 components?', '60% + 30% = 90%.'),
  C.ex('Confusion matrix [[4,1],[1,4]]. Compute accuracy, precision, recall, FPR.', 'TN=4, FP=1, FN=1, TP=4.\nAccuracy = 8/10 = 80%. Precision = 4/5 = 80%. Recall = 4/5 = 80%. FPR = 1/5 = 20%.'),
  C.ex('Write code to compute WCSS for K = 1..3 with KMeans.', `k_values = [1, 2, 3]\nwcss = []\nfor k in k_values:\n    model = KMeans(n_clusters=k, random_state=42, n_init=10)\n    model.fit(X)\n    wcss.append(model.inertia_)\nplt.plot(k_values, wcss, marker='o')`, 'code'),
  C.ex('Write code: standardize 3 features then reduce to 2 components and print total variance kept.', `X_scaled = StandardScaler().fit_transform(data)\npca = PCA(n_components=2)\nX_pca = pca.fit_transform(X_scaled)\nprint(pca.explained_variance_ratio_.sum() * 100)`, 'code'),
]

/* ===================== 4. CNNs and Transfer Learning ===================== */
const D = mk('cnn')
const cnn: Q[] = [
  D.tf('Flattening an image for an MLP loses its spatial structure.', true),
  D.tf('A pooling layer increases the size of the feature map.', false, 'Pooling reduces spatial size and computation.'),
  D.tf('A grayscale image has 1 channel and an RGB image has 3.', true),
  D.tf('Feature extraction freezes the pre-trained layers and trains only the new head.', true),
  D.tf('Fine-tuning normally uses a small learning rate.', true, 'The model already has useful knowledge, so we make small changes.'),
  D.mcq('Stride is:', ['the size of the kernel', 'pixels added at the border', 'the number of pixels the filter moves each step', 'the number of channels'], 2),
  D.mcq('Small dataset that is similar to the original one: what do you do?', ['Train from scratch', 'Freeze most layers, tune the last 1-2', 'Unfreeze everything', 'Use no pretrained model'], 1),
  D.mcq('In the Keras example, why is the last layer Dense(4, softmax)?', ['4 filters', '4 target classes', '4 channels', 'batch size 4'], 1),
  D.mcq('Source = everyday photos, target = X-ray images. This problem is called:', ['Overfitting', 'Domain mismatch', 'Padding', 'Pooling'], 1),
  D.fib('include_top=False removes the original ___ head.', [['classification', 'classifier']]),
  D.fib('Padding adds extra pixels around the ___ of an image.', [['border', 'borders', 'edge', 'edges']]),
  D.fib('A kernel is a small matrix of ___.', [['weights']]),
  D.qa('Give the four reasons to reuse a pretrained model.', '1) Save time.\n2) Need less data.\n3) Lower computational cost.\n4) Often higher accuracy (not guaranteed).'),
  D.qa('Compare feature extraction and fine-tuning.', 'Feature extraction freezes the pre-trained base and trains only the new head.\nFine-tuning unfreezes some base layers and trains them with a small learning rate.\nFeature extraction is faster, cheaper and suits small datasets.\nFine-tuning is slower and costs more but adapts better to the new task.\nFine-tuning on too little data may cause overfitting.'),
  D.qa('How can we reduce overfitting with small data?', 'Collect more representative images or data.\nApply data augmentation such as rotation, flipping and cropping.\nUse regularization (dropout, weight decay) and a simpler model.\nFreeze more layers of the pretrained model so fewer parameters are trained.\nMonitor a validation set and stop early when the validation loss rises.'),
  D.ex('Input 5x5, kernel 3x3, stride 1, padding 0. What is the output size? What if padding = 1?', 'out = (n - k + 2p)/s + 1 = (5-3+0)/1 + 1 = 3 -> 3x3.\nWith p = 1: (5-3+2)/1 + 1 = 5 -> 5x5.'),
  D.ex('Input 7x7, kernel 3x3, stride 2, padding 0. Output size?', '(7-3)/2 + 1 = 3 -> 3x3.'),
  D.ex('Parameters of a conv layer: 16 filters of 3x3 on an RGB input (with biases).', '(3 x 3 x 3) x 16 + 16 = 432 + 16 = 448.'),
  D.ex('Apply 2x2 max pooling (stride 2) to [[1,3,2,4],[5,6,1,2],[7,2,9,0],[3,4,1,8]].', 'Blocks: [1,3,5,6] -> 6, [2,4,1,2] -> 4, [7,2,3,4] -> 7, [9,0,1,8] -> 9.\nResult [[6,4],[7,9]].'),
  D.ex('Write the Keras code to build a MobileNetV2 feature extractor with 4 output classes.', `base_model = tf.keras.applications.MobileNetV2(weights="imagenet", include_top=False, input_shape=(224, 224, 3))\nbase_model.trainable = False\nmodel = tf.keras.Sequential([\n    base_model,\n    tf.keras.layers.GlobalAveragePooling2D(),\n    tf.keras.layers.Dense(4, activation="softmax")\n])\nmodel.compile(optimizer="adam", loss="categorical_crossentropy", metrics=["accuracy"])`, 'code'),
  D.ex('Write the optional fine-tuning step: unfreeze but keep all but the last 30 layers frozen.', `base_model.trainable = True\nfor layer in base_model.layers[:-30]:\n    layer.trainable = False\nmodel.compile(optimizer=tf.keras.optimizers.Adam(1e-5), loss="categorical_crossentropy", metrics=["accuracy"])`, 'code'),
]

/* ===================== 5. Embeddings and Semantic Search ===================== */
const E = mk('emb')
const emb: Q[] = [
  E.tf('With one-hot vectors, "cat" is as far from "dog" as from "car".', true),
  E.tf('Static word embeddings give "bank" a different vector in "river bank" and "bank account".', false, 'That is contextual embeddings (BERT, GPT). Static ones (word2vec) give one vector.'),
  E.tf('t-SNE focuses on preserving local structure and may distort global distances.', true),
  E.tf('UMAP is usually faster than t-SNE on large datasets.', true),
  E.tf('CBOW predicts the center word from its context words.', true),
  E.tf('The query must use the same embedding model that indexed the documents.', true),
  E.mcq('Skip-gram does what?', ['Predicts context words from the center word', 'Predicts the center word from context', 'Compresses images', 'Reduces dimensions'], 0),
  E.mcq('Which model family makes sentence embeddings for semantic search?', ['ResNet', 'Sentence-BERT', 'k-Means', 'LoRA'], 1),
  E.mcq('Typical chunk overlap when splitting documents:', ['0%', '10-20%', '50-60%', '100%'], 1),
  E.mcq('Which is a vector database named in the lesson?', ['pgvector', 'Excel', 'MySQL dump', 'Redis list'], 0, 'Also Qdrant and FAISS.'),
  E.fib('Embeddings are ___ vectors, short lists of real numbers.', [['dense']]),
  E.fib('After pooling, the vector is L2-normalized so its length is ___.', [['1', 'one']]),
  E.fib('The most popular skip-gram training trick is negative ___.', [['sampling']]),
  E.qa('Why does one-hot encoding fail?', 'Too big: 50,000 words need 50,000 dimensions per word, almost all zeros.\nNo meaning: "cat" is as far from "dog" as from "car".\nNo sharing: learning "cat" tells the model nothing about "dog".\nTherefore we want dense vectors where similar items get similar numbers.'),
  E.qa('Explain the 5 steps of offline indexing.', '1) Raw documents.\n2) Text chunking with overlap.\n3) Embedding model.\n4) Vector embeddings (pooling + L2 norm).\n5) Store in a vector database with text and metadata.'),
  E.qa('Describe the query retrieval flow.', 'User query: take the question and apply the same text normalization used for indexing.\nQuery embedding: encode it with the exact same embedding model into an L2-normalized vector.\nVector similarity search: compare with stored vectors using an ANN index (HNSW) and cosine or dot product.\nTop-K matches: rank by score, filter by a threshold, optionally re-rank with a cross-encoder.\nRetrieved context: return the chunks or inject them into the LLM prompt.'),
  E.qa('Explain bias, domain mismatch and chunking limits.', 'Bias: embeddings learn stereotypes from training data.\nDomain mismatch: a general model handles medical/legal jargon poorly.\nChunking: splitting can separate a concept from its explanation and lose context.'),
  E.ex('cat = [0.8, 0.3], dog = [0.7, 0.4], car = [-0.6, 0.9]. Compute cosine similarity cat-dog and cat-car.', 'cat.dog = 0.56+0.12 = 0.68; |cat| = 0.854, |dog| = 0.806 -> cos = 0.68/0.689 = 0.987 (very similar).\ncat.car = -0.48+0.27 = -0.21 -> cos is negative (different).'),
  E.ex('How many numbers do 10,000 words use in a one-hot encoding vs a 300-d embedding?', 'One-hot: 10,000 x 10,000 values (10,000 per word). Embedding: 10,000 x 300 values (300 per word).'),
  E.ex('Train a skip-gram Word2Vec (gensim) on 3 tiny sentences.', `sentences = [["i","drink","coffee"], ["i","drink","tea"], ["i","drive","car"]]\nmodel = Word2Vec(sentences, vector_size=100, window=2, min_count=1, sg=1)`, 'code', 'sg=1 = skip-gram, sg=0 = CBOW.'),
  E.ex('Write code using SentenceTransformer to compare a question with two sentences.', `model = SentenceTransformer("all-MiniLM-L6-v2")\na = model.encode("I can't remember my password")\nb = model.encode("How do I get back into my account?")\nc = model.encode("The weather is nice today")\nprint(a.shape)            # (384,)\nprint(util.cos_sim(a, b)) # high\nprint(util.cos_sim(a, c)) # low`, 'code'),
]

/* ===================== 6. Transformers, Fine-tuning, Prompting ===================== */
const F = mk('tr')
const tr: Q[] = [
  F.tf('RNNs process all tokens in parallel.', false, 'RNNs are sequential. Transformers use self-attention to process tokens in parallel.'),
  F.tf('In self-attention, Query asks what a token is looking for and Key says what it offers.', true),
  F.tf('Encoder models like BERT understand input; decoder models like GPT generate text.', true),
  F.tf('LoRA trains small added matrices while keeping the original weights frozen.', true),
  F.tf('Training from scratch is always the wrong choice.', false, 'It is fine when you need full control, have unique data, or no suitable pretrained model.'),
  F.mcq('Which is NOT one of the five RNN limitations?', ['Vanishing gradient', 'Exploding gradient', 'Sequential processing', 'Positional encoding'], 3),
  F.mcq('A standard Transformer encoder block contains:', ['Conv + Pool', 'Multi-head attention, Add & Norm, FFN, Add & Norm', 'Only an FFN', 'Softmax + k-Means'], 1),
  F.mcq('Recommended order when adapting an LLM:', ['Fine-tune -> prompt -> retrieval', 'Prompt -> retrieval -> fine-tune last', 'Retrieval -> train from scratch', 'Fine-tune only'], 1),
  F.mcq('Partial fine-tuning means:', ['Freeze everything', 'Unfreeze all layers', 'Freeze early layers, unfreeze selected later ones', 'Train only the prompt'], 2),
  F.fib('The three input steps are tokenization, token embedding and ___ encoding.', [['positional', 'position']]),
  F.fib('Each head in Multi-Head Attention learns a different ___ pattern.', [['attention']]),
  F.fib('SFT stands for ___ Fine-Tuning.', [['supervised']]),
  F.qa('Why do Transformers scale well?', 'They process all tokens in parallel, which fits GPUs well.\nTheir capacity grows with more layers, heads and dimensions.\nThey can be trained on very large datasets.\nMore computing power can be used effectively.\nMore parameters alone do not guarantee better results.'),
  F.qa('Why do RNNs struggle with long sequences?', 'Vanishing gradients make early information fade away.\nExploding gradients make training unstable.\nLong-term dependencies are hard to learn.\nProcessing is sequential, so training is slow.\nThe single hidden state is an information bottleneck.'),
  F.qa('Compare feature extraction, partial and full fine-tuning.', 'Feature extraction: freeze the backbone, train a new head.\nPartial: freeze early layers, unfreeze later ones.\nFull: update all or nearly all layers (most compute).'),
  F.qa('What is the difference between fine-tuning and prompting?', 'Fine-tuning changes the model weights by training on extra data.\nPrompting changes only the input (instructions, examples, context).\nPrompting is fast, cheap and needs no training.\nFine-tuning costs more but gives consistent style or domain behavior.\nTry prompting first; fine-tune only if prompting is not enough.'),
  F.ex('d_k = 64. What is the scaling factor in softmax(QK^T / sqrt(d_k)) V?', 'sqrt(64) = 8, so scores are divided by 8.'),
  F.ex('Softmax of scores [2.0, 1.0, 0.1].', 'exp = [7.389, 2.718, 1.105], sum = 11.212.\nProbabilities = [0.66, 0.24, 0.10].'),
  F.ex('A weight matrix is 1000 x 1000. Compare full fine-tuning vs LoRA with rank r = 8.', 'Full: 1000 x 1000 = 1,000,000 trainable values.\nLoRA: A (1000x8) + B (8x1000) = 16,000 values, about 1.6% of the full matrix.'),
  F.ex('Write a PyTorch-style sketch to freeze a backbone and train only a new head (feature extraction).', `for p in backbone.parameters():\n    p.requires_grad = False\nhead = nn.Linear(hidden_dim, num_classes)\noptimizer = torch.optim.Adam(head.parameters(), lr=1e-3)`, 'code', 'Same idea as base_model.trainable = False in Keras.'),
]

/* ===================== 7. LLMs in Depth (L04) ===================== */
const G = mk('llm')
const llm: Q[] = [
  G.tf('An LLM is trained mainly to predict the next token.', true, 'Pre-training = next-token prediction on huge amounts of text.'),
  G.tf('The context window counts only the input tokens, not the output.', false, 'It is the total the model handles at once: system prompt + history + new message + the generated answer.'),
  G.tf('Temperature 0 makes the output close to deterministic.', true, 'The model almost always picks the most likely token.'),
  G.tf('Output tokens are usually priced higher than input tokens.', true, 'Each output token needs its own forward pass, so providers charge more for them.'),
  G.tf('An LLM API remembers your previous calls by itself.', false, 'APIs are stateless. The app must resend the conversation history every call.'),
  G.mcq('Which order describes how a chat LLM is usually built?', ['Fine-tune -> pre-train -> deploy', 'Pre-train -> instruction tuning (SFT) -> preference tuning (RLHF)', 'RLHF -> pre-train -> SFT', 'Tokenize -> cluster -> deploy'], 1),
  G.mcq('Roughly how many English words fit in 1,000 tokens?', ['about 100', 'about 750', 'about 4,000', 'exactly 1,000'], 1, 'Rule of thumb: 1 token = about 4 characters = about 0.75 English words.'),
  G.mcq('Raising the temperature makes the output:', ['shorter', 'more random and creative', 'more factual', 'cheaper'], 1),
  G.mcq('What does the KV cache speed up during serving?', ['Tokenization', 'Generating each new token by reusing earlier attention keys and values', 'Downloading the model', 'Training'], 1),
  G.fib('LLMs generate text one ___ at a time.', [['token']]),
  G.fib('The maximum number of tokens a model can handle at once is its context ___.', [['window']]),
  G.fib('API usage is usually billed per million ___.', [['tokens', 'token']]),
  G.qa('Explain how an LLM is built, from raw text to a chat assistant.', '1) Collect and clean a huge text dataset, then tokenize it.\n2) Pre-train a Transformer to predict the next token (this gives a base model).\n3) Instruction-tune (SFT) on prompt-answer examples so it follows instructions.\n4) Preference-tune (RLHF or similar) so answers are helpful and safe.\n5) Evaluate, then deploy it on GPU servers behind an API.'),
  G.qa('How is an LLM served (inference)?', 'The prompt is tokenized and sent to the model on GPU servers.\nPrefill: the whole prompt is processed in one parallel pass.\nDecode: new tokens are generated one at a time, each added to the input (autoregressive).\nA KV cache stores past keys and values so earlier tokens are not recomputed.\nServers batch many users together and can stream tokens back as they are made.'),
  G.qa('What does temperature do, and when do you use a low or high value?', 'Temperature divides the logits before softmax.\nLow (0-0.3): sharper distribution, stable and repeatable answers.\nUse low for extraction, classification, code and facts.\nHigh (0.7-1+): flatter distribution, more varied and creative text.\nUse high for brainstorming and creative writing; too high gives nonsense.'),
  G.ex('Logits [2, 1]. Find the probability of the first token at T = 1 and at T = 0.5.', 'T = 1: e^2/(e^2+e^1) = 7.389/10.107 = 0.731.\nT = 0.5: divide by 0.5 -> [4, 2]: e^4/(e^4+e^2) = 54.60/61.99 = 0.881.\nLower temperature makes the top token more likely.'),
  G.ex('A document has 3,000 English words. Estimate the tokens (1 token = about 0.75 words).', '3,000 / 0.75 = 4,000 tokens.'),
  G.ex('Price: $3 per 1M input tokens and $15 per 1M output tokens. One request uses 2,000 input and 500 output tokens. Find the cost per request and for 10,000 requests.', 'Input: 2,000 x 3 / 1,000,000 = $0.006.\nOutput: 500 x 15 / 1,000,000 = $0.0075.\nPer request = $0.0135. For 10,000 requests = $135.'),
  G.ex('Context window = 8,000 tokens. System prompt 500, chat history 6,200, and you reserve 1,000 for the answer. How many tokens are left for the new user message?', '8,000 - 500 - 6,200 - 1,000 = 300 tokens.\nIf the message is longer, trim or summarize the old history.'),
  G.ex('Write Python to count the tokens of a text with tiktoken.', `import tiktoken\nenc = tiktoken.get_encoding("cl100k_base")\ntokens = enc.encode("Hello, how are you?")\nprint(len(tokens), tokens)\nprint(enc.decode(tokens))   # back to the original text`, 'code'),
  G.ex('Write a function that estimates the dollar cost of one API call.', `def cost(input_tokens, output_tokens, in_price=3.0, out_price=15.0):\n    # prices are in $ per 1M tokens\n    return input_tokens / 1e6 * in_price + output_tokens / 1e6 * out_price\n\nprint(cost(2000, 500))   # 0.0135`, 'code'),
  G.ex('Write NumPy code that applies temperature to logits and then softmax.', `def softmax_t(logits, T=1.0):\n    z = np.array(logits) / T\n    e = np.exp(z - z.max())   # subtract max for stability\n    return e / e.sum()\n\nprint(softmax_t([2, 1], T=0.5))   # [0.881 0.119]`, 'code'),
]

/* ===================== 8. Prompt Engineering (L04) ===================== */
const H = mk('pe')
const pe: Q[] = [
  H.tf('A system prompt sets the role, rules and tone for the whole conversation.', true),
  H.tf('Few-shot prompting means giving the model a few examples of input and desired output.', true),
  H.tf('Chain-of-thought prompting asks the model to answer with a single word only.', false, 'It asks the model to reason step by step before the final answer.'),
  H.tf('JSON mode guarantees that the facts inside the JSON are correct.', false, 'It only makes the output valid JSON; the content can still be wrong.'),
  H.tf("Allowing the model to say \"I don't know\" can reduce hallucination.", true, 'Without that option the model may invent an answer.'),
  H.mcq('Zero-shot prompting means:', ['Only the instruction is given, no examples', 'Temperature is zero', 'There is no system prompt', 'The model gets zero tokens'], 0),
  H.mcq('Which technique helps most on multi-step math word problems?', ['Chain-of-thought', 'Higher temperature', 'Removing the system prompt', 'Shorter max_tokens'], 0),
  H.mcq('A hallucination is:', ['A slow response', 'Fluent, confident output that is false or made up', 'A JSON syntax error', 'A rate limit'], 1),
  H.mcq('The best way to ground answers in your company documents:', ['Raise the temperature', 'Retrieve the relevant documents and put them in the prompt (RAG)', 'Ask the model to be honest', 'Write a longer persona'], 1),
  H.fib('Giving a few worked examples in the prompt is called ___-shot prompting.', [['few']]),
  H.fib('Asking the model to "think step by step" is called chain-of-___.', [['thought']]),
  H.fib('Fetching documents and adding them to the prompt is called ___ (retrieval-augmented generation).', [['rag']]),
  H.qa('What makes a good prompt?', 'A clear task, and who the audience is.\nThe context and data the model needs.\nConstraints: length, format, tone and language.\nExamples of good output (few-shot) when the format matters.\nInstructions separated from data with delimiters or tags; then test and iterate.'),
  H.qa('Compare zero-shot, few-shot and chain-of-thought prompting.', 'Zero-shot: only the instruction; fast and cheap, fine for simple tasks.\nFew-shot: add 2-5 examples; best when format or style must be consistent.\nChain-of-thought: ask for step-by-step reasoning before the answer.\nCoT helps math, logic and multi-step problems but uses more tokens.\nThey can be combined: few-shot examples that include the reasoning.'),
  H.qa('List ways to mitigate hallucination.', 'Ground the model with retrieved sources (RAG) and tell it to answer only from them.\nAsk for citations or quotes from the source.\nAllow "I don\'t know" when information is missing.\nUse a low temperature for factual tasks.\nValidate the output (schema, rules, human review) for important decisions.'),
  H.qa('Why use structured output (JSON) in an application?', 'Code can parse JSON directly instead of guessing from free text.\nA schema fixes the field names and types.\nIt is easy to validate and reject bad output.\nIt connects the LLM to databases, APIs and the UI.\nUse JSON mode or a JSON schema, plus validation (e.g. Pydantic).'),
  H.ex('Write a few-shot messages list that classifies review sentiment as positive or negative.', `messages = [\n    {"role": "system", "content": "Classify the sentiment. Reply with one word: positive or negative."},\n    {"role": "user", "content": "The food was amazing!"},\n    {"role": "assistant", "content": "positive"},\n    {"role": "user", "content": "Delivery took two hours and it was cold."},\n    {"role": "assistant", "content": "negative"},\n    {"role": "user", "content": "Great service, will come again."},   # the real input\n]`, 'code', 'The assistant messages show the exact answer format.'),
  H.ex('Use the OpenAI API in JSON mode to extract name and age from a sentence.', `resp = client.chat.completions.create(\n    model="gpt-4o-mini",\n    response_format={"type": "json_object"},\n    messages=[\n        {"role": "system", "content": "Extract the person. Return JSON with keys name (string) and age (integer)."},\n        {"role": "user", "content": "Dara is 21 years old and lives in Phnom Penh."},\n    ],\n)\ndata = json.loads(resp.choices[0].message.content)\nprint(data["name"], data["age"])   # Dara 21`, 'code', 'JSON mode requires the word JSON to appear in the prompt.'),
  H.ex('Validate an LLM JSON answer with Pydantic and retry once if it fails.', `from pydantic import BaseModel, ValidationError\n\nclass Person(BaseModel):\n    name: str\n    age: int\n\ndef extract(text):\n    for attempt in range(2):\n        raw = call_llm(text)\n        try:\n            return Person.model_validate_json(raw)\n        except ValidationError:\n            continue\n    return None`, 'code'),
  H.ex('A few-shot prompt has 5 examples of 120 tokens each plus 80 tokens of instructions. It runs 20,000 times at $0.50 per 1M input tokens. Find the total prompt cost and the cost of the examples alone.', 'Prompt = 5 x 120 + 80 = 680 tokens.\nTotal: 680 x 20,000 = 13.6M tokens x $0.50 = $6.80.\nExamples only: 600 x 20,000 = 12M tokens = $6.00.'),
  H.ex('Chain-of-thought adds 300 output tokens per answer. For 1,000 questions at $10 per 1M output tokens, what is the extra cost?', '300 x 1,000 = 300,000 tokens.\n300,000 / 1,000,000 x $10 = $3.00 extra.'),
]

/* ===================== 9. LLM APIs for Developers (L04) ===================== */
const I = mk('api')
const api: Q[] = [
  I.tf('API keys should be stored in environment variables, not in source code.', true),
  I.tf('HTTP 429 means you hit a rate limit.', true),
  I.tf('You should automatically retry a 400 Bad Request error.', false, 'A 400 means the request itself is wrong, so the same request will fail again. Fix it instead.'),
  I.tf('Streaming sends the answer in small pieces as it is generated.', true),
  I.tf('Streaming reduces the number of output tokens you pay for.', false, 'Same tokens, same price; it only improves the perceived speed.'),
  I.mcq('In the OpenAI Python SDK, the reply text is at:', ['resp.text', 'resp.choices[0].message.content', 'resp.content[0].text', 'resp["output"]'], 1),
  I.mcq('In the Anthropic (Claude) Python SDK, the reply text is at:', ['msg.content[0].text', 'msg.choices[0].text', 'msg.output', 'msg.message'], 0),
  I.mcq('The best strategy when you receive a 429 or 503 error:', ['Retry immediately in a tight loop', 'Retry with exponential backoff and jitter', 'Give up forever', 'Switch API keys every request'], 1),
  I.mcq('TPM in rate limits stands for:', ['Tokens per minute', 'Tests per model', 'Time per message', 'Tokens per model'], 0),
  I.fib('Waiting 1, 2, 4, 8 seconds between retries is called exponential ___.', [['backoff', 'back-off', 'back off']]),
  I.fib('Adding a small random delay to each retry is called ___.', [['jitter']]),
  I.fib("In Anthropic's Messages API, the system prompt is passed in the ___ parameter.", [['system']]),
  I.qa('Describe the basic steps to call an LLM API from Python.', '1) Install the SDK (pip install anthropic / openai / google-genai).\n2) Put the API key in an environment variable.\n3) Create a client object.\n4) Send the model name, messages and settings (max_tokens, temperature).\n5) Read the text from the response and handle errors.'),
  I.qa('Which errors should be retried and which should not?', 'Retry: 429 rate limit, 500/502/503 server errors, 529 overloaded, timeouts and network errors.\nDo not retry: 400 bad request, 401 invalid key, 403 permission, 404 wrong model or URL.\nRetry with exponential backoff, jitter and a maximum number of attempts.\nRespect the Retry-After header if the server sends one.\nLog every failure so you can see patterns.'),
  I.qa('Explain why and how to stream LLM responses.', 'Without streaming the user waits for the whole answer, often many seconds.\nStreaming sends tokens as they are generated, so text appears almost at once.\nIn the SDK set stream=True (OpenAI) or use client.messages.stream (Anthropic).\nLoop over the chunks and send each piece to the user.\nTotal time and cost stay the same; the perceived speed is much better.'),
  I.qa('List backend integration patterns for LLMs in Python.', 'Service (wrapper) layer: one module hides the provider SDK from the rest of the app.\nConfig in environment variables (keys, model names).\nRetries, timeouts and fallbacks inside the wrapper.\nBackground jobs or queues for slow tasks; caching for repeated requests.\nLogging of tokens, latency and cost for every call.'),
  I.ex('Write a basic OpenAI chat call in Python and print the token usage.', `from openai import OpenAI\nclient = OpenAI()   # reads OPENAI_API_KEY\nresp = client.chat.completions.create(\n    model="gpt-4o-mini",\n    messages=[{"role": "user", "content": "Say hello in Khmer"}],\n)\nprint(resp.choices[0].message.content)\nprint(resp.usage.prompt_tokens, resp.usage.completion_tokens)`, 'code'),
  I.ex('Write a basic Gemini call in Python.', `from google import genai\nclient = genai.Client()   # reads GEMINI_API_KEY\nresp = client.models.generate_content(\n    model="gemini-2.5-flash",\n    contents="Explain RAG in one sentence.",\n)\nprint(resp.text)`, 'code'),
  I.ex('Stream a Claude response and print it as it arrives.', `import anthropic\nclient = anthropic.Anthropic()   # reads ANTHROPIC_API_KEY\nwith client.messages.stream(\n    model="claude-haiku-5-5",\n    max_tokens=500,\n    messages=[{"role": "user", "content": "Describe Angkor Wat in 3 sentences."}],\n) as stream:\n    for text in stream.text_stream:\n        print(text, end="", flush=True)`, 'code'),
  I.ex('Write a retry helper with exponential backoff and jitter.', `import time, random\nfrom anthropic import RateLimitError, APIConnectionError, InternalServerError\n\ndef call_with_retry(fn, max_retries=5):\n    for attempt in range(max_retries):\n        try:\n            return fn()\n        except (RateLimitError, APIConnectionError, InternalServerError):\n            if attempt == max_retries - 1:\n                raise\n            time.sleep(2 ** attempt + random.uniform(0, 1))`, 'code', 'The openai package has exceptions with the same names.'),
  I.ex('Backoff starts at 1 s and doubles each time. What is the total waiting time over 5 retries (no jitter)?', '1 + 2 + 4 + 8 + 16 = 31 seconds.'),
  I.ex('Limits: 60 requests/minute and 40,000 tokens/minute. Each request uses about 2,500 tokens. How many requests per minute can you really send?', 'Token limit: 40,000 / 2,500 = 16 requests.\nRequest limit: 60.\nThe smaller one wins: 16 requests per minute.'),
  I.ex('Timeout 30 s, max 3 attempts, waits of 1 s and 2 s between attempts. What is the worst-case total time?', '3 x 30 + 1 + 2 = 93 seconds.\nThis is why the UI needs a loading state and a fallback.'),
]

/* ===================== 10. Building an AI Feature (L04) ===================== */
const J = mk('aif')
const aif: Q[] = [
  J.tf('The LLM call should happen on your server, not directly in the browser.', true, 'The browser would expose your secret API key.'),
  J.tf('A streaming UI shows text as it arrives instead of waiting for the full answer.', true),
  J.tf('Thumbs-up / thumbs-down buttons give useful feedback for improving prompts.', true),
  J.tf('If the AI call fails, it is acceptable for the whole page to crash.', false, 'Use a fallback: a friendly message, a retry button, a cached answer or a simpler model.'),
  J.tf('Users should be able to stop a long generation.', true),
  J.mcq('What is the first step when adding an AI feature to an existing app?', ['Pick the user problem and a success metric', 'Buy GPUs', 'Fine-tune a model', 'Rewrite the frontend'], 0),
  J.mcq('The best UX while waiting for the first token:', ['Show nothing', 'A typing or loading indicator', 'Reload the page', 'Show an error'], 1),
  J.mcq('A good fallback when the main model times out:', ['A clear message with a retry button, or a backup model', 'Return an empty 200 response', 'Retry forever', 'Remove the feature permanently'], 0),
  J.mcq('Which browser API reads a streamed fetch response?', ['response.body.getReader()', 'localStorage', 'document.cookie', 'setInterval'], 0),
  J.fib('FastAPI returns a stream with ___Response.', [['streaming']]),
  J.fib('The browser EventSource API is used with Server-Sent ___.', [['events']]),
  J.fib('A "Regenerate" button asks the model for a ___ answer.', [['new', 'different']]),
  J.qa('Describe the architecture for adding an AI feature to an existing web app.', 'Frontend: a UI component (chat box or button) sends the request to your backend.\nBackend endpoint: checks auth, builds the prompt and adds context from your database.\nLLM service layer: calls the provider with retries, timeouts and streaming.\nThe response streams back to the frontend and is shown progressively.\nLogs, feedback and cost are stored for monitoring.'),
  J.qa('List UX patterns for AI features.', 'Streaming text with a typing indicator and a Stop button.\nRegenerate, edit and copy buttons.\nFeedback buttons (thumbs up/down, optional comment).\nA clear AI label and a note that answers may contain mistakes.\nSuggested prompts or examples in the empty state.'),
  J.qa('What fallbacks should an AI feature have?', 'Timeout plus retry with backoff for temporary errors.\nA backup model or provider if the main one fails.\nA cached or default answer for common requests.\nA friendly error message with a retry button, never a blank screen.\nThe rest of the app keeps working when the AI is down (graceful degradation).'),
  J.qa('How do you measure whether an AI feature is successful?', 'Define a goal metric before building (e.g. time saved, tickets solved).\nTrack usage, thumbs-up rate and regenerate rate.\nMonitor latency, error rate and cost per user.\nReview samples of real outputs for quality and safety.\nRun A/B tests when changing prompts or models.'),
  J.ex('Write a FastAPI endpoint that streams a Claude answer as plain text.', `from fastapi import FastAPI\nfrom fastapi.responses import StreamingResponse\nfrom pydantic import BaseModel\nimport anthropic\n\napp = FastAPI()\nclient = anthropic.Anthropic()\n\nclass ChatIn(BaseModel):\n    message: str\n\n@app.post("/api/chat")\ndef chat(body: ChatIn):\n    def generate():\n        with client.messages.stream(\n            model="claude-haiku-5-5", max_tokens=800,\n            messages=[{"role": "user", "content": body.message}],\n        ) as stream:\n            for text in stream.text_stream:\n                yield text\n    return StreamingResponse(generate(), media_type="text/plain")`, 'code'),
  J.ex('Write the JavaScript that sends a message and shows the streamed reply.', `async function send(message) {\n  const res = await fetch("/api/chat", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify({ message }),\n  });\n  const reader = res.body.getReader();\n  const decoder = new TextDecoder();\n  while (true) {\n    const { done, value } = await reader.read();\n    if (done) break;\n    output.textContent += decoder.decode(value, { stream: true });\n  }\n}`, 'code'),
  J.ex('Add a Stop button using AbortController.', `let controller = null;\n\nasync function send(message) {\n  controller = new AbortController();\n  const res = await fetch("/api/chat", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify({ message }),\n    signal: controller.signal,\n  });\n  // ...read the stream as before\n}\n\nstopBtn.onclick = () => controller && controller.abort();`, 'code'),
  J.ex('Write a FastAPI endpoint that saves thumbs-up / thumbs-down feedback.', `class Feedback(BaseModel):\n    message_id: str\n    rating: int            # 1 = thumbs up, -1 = thumbs down\n    comment: str | None = None\n\n@app.post("/api/feedback")\ndef feedback(fb: Feedback):\n    db.insert("feedback", fb.model_dump())\n    return {"ok": True}`, 'code'),
  J.ex('Write an answer() function that falls back to a smaller model, then to a friendly message.', `def answer(prompt):\n    for model in ["claude-sonnet-5-5", "claude-haiku-5-5"]:\n        try:\n            m = client.with_options(timeout=20).messages.create(\n                model=model, max_tokens=500,\n                messages=[{"role": "user", "content": prompt}])\n            return m.content[0].text\n        except (anthropic.APITimeoutError, anthropic.APIStatusError):\n            continue\n    return "Sorry, the assistant is busy right now. Please try again."`, 'code'),
  J.ex('1,200 answers were rated and 960 got thumbs up. After a prompt change, 1,000 were rated and 870 got thumbs up. Compare the satisfaction rates.', 'Before: 960 / 1,200 = 80%.\nAfter: 870 / 1,000 = 87%.\nImprovement: +7 percentage points.'),
  J.ex('2,000 active users send 30 messages each per month. Average 1,500 input + 400 output tokens per message. Prices: $1 per 1M input, $5 per 1M output. Find the monthly cost and the cost per user.', 'Messages = 2,000 x 30 = 60,000.\nInput: 60,000 x 1,500 = 90M tokens -> $90.\nOutput: 60,000 x 400 = 24M tokens -> $120.\nTotal = $210 per month; per user = $210 / 2,000 = $0.105.'),
]

/* ===================== 11. Open-Source and Local Models (L04) ===================== */
const K = mk('oss')
const oss: Q[] = [
  K.tf('The Hugging Face Hub hosts models, datasets and Spaces (demo apps).', true),
  K.tf('Ollama lets you download and run LLMs on your own computer.', true),
  K.tf('Running a model locally sends your data to the model provider.', false, 'With a local model, the data stays on your machine.'),
  K.tf('Quantization stores weights with fewer bits to save memory.', true, 'For example 16-bit -> 4-bit, with a small loss of quality.'),
  K.tf('Open-weight models are always better than the best API models.', false, 'Top API models often lead on quality. Local wins on privacy, offline use, cost at high volume and control.'),
  K.mcq('Which command downloads (if needed) and chats with a model in Ollama?', ['ollama run llama3.2', 'pip run llama', 'hf chat', 'docker llama'], 0),
  K.mcq('The Hugging Face library that provides pipeline() and AutoModel is:', ['transformers', 'pandas', 'flask', 'ollama'], 0),
  K.mcq('About how much memory do the weights of a 7B model need in 16-bit (FP16)?', ['3.5 GB', '7 GB', '14 GB', '56 GB'], 2, '7B x 2 bytes = 14 GB, plus extra for the KV cache.'),
  K.mcq('When does a local model beat an API?', ['Sensitive data that must not leave, offline use, or very high volume', 'When you need the best possible quality and have no hardware', 'When you have no GPU and little RAM', 'Never'], 0),
  K.fib('A Hugging Face page describing a model\'s training data, uses and limits is a model ___.', [['card']]),
  K.fib('Ollama serves a local REST API on port ___.', [['11434']]),
  K.fib('The file format often used for quantized models by llama.cpp and Ollama is ___.', [['gguf']]),
  K.qa('What is the Hugging Face ecosystem?', 'Hub: a place to share models, datasets and Spaces (demo apps).\ntransformers: load and run models (pipeline, AutoModel, AutoTokenizer).\ndatasets: load and process datasets.\ntokenizers, PEFT (LoRA) and accelerate help with training and fine-tuning.\nModel cards and licenses explain how a model may be used and its limits.'),
  K.qa('When does a local model beat an API, and when does the API win?', 'Local wins: private or regulated data must stay in-house.\nLocal wins: offline or edge use, no per-token cost at high volume, full control and customization.\nAPI wins: best quality, no hardware to buy or maintain.\nAPI wins: easy scaling, long context and new features quickly.\nMany teams use both: local for simple or private tasks, API for hard ones.'),
  K.qa('What is quantization and what is the trade-off?', 'Quantization stores weights with fewer bits, e.g. 16-bit -> 8-bit or 4-bit.\nMemory and disk drop a lot (4-bit is about 1/4 of 16-bit).\nThe model can run on smaller GPUs or a laptop and is often faster.\nThe cost is some quality loss, larger at very low bits.\n4-bit (e.g. Q4_K_M) is a popular balance.'),
  K.qa('What should you check before using an open model?', 'License: is commercial use allowed?\nSize compared with your hardware (RAM / VRAM).\nQuality on your own task (test it, check benchmarks).\nLanguage support (e.g. Khmer) and context length.\nThe model card: training data, limits and safety notes.'),
  K.ex('Weight memory for an 8B model at 16-bit, 8-bit and 4-bit.', '16-bit: 8B x 2 bytes = 16 GB.\n8-bit: 8B x 1 byte = 8 GB.\n4-bit: 8B x 0.5 byte = 4 GB.'),
  K.ex('A 70B model at 4-bit. How much memory do the weights need? Does it fit on a 24 GB GPU?', '70B x 0.5 byte = 35 GB.\n35 GB > 24 GB, so it does not fit on one 24 GB GPU.'),
  K.ex('An API costs $0.60 per 1M tokens. A local GPU server costs $300 per month all-in. Above what monthly volume is local cheaper?', '300 / 0.60 = 500 -> 500M tokens per month.\nAbove 500 million tokens per month, local is cheaper (if quality is good enough).'),
  K.ex('Use Hugging Face pipelines for sentiment analysis and text generation.', `from transformers import pipeline\n\nclf = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")\nprint(clf("I love this course!"))   # [{'label': 'POSITIVE', 'score': 0.99...}]\n\ngen = pipeline("text-generation", model="Qwen/Qwen2.5-0.5B-Instruct")\nprint(gen("Explain AI in one sentence:", max_new_tokens=40)[0]["generated_text"])`, 'code'),
  K.ex('Chat with a local Ollama model from Python.', `# terminal:  ollama pull llama3.2\nimport ollama\nresp = ollama.chat(\n    model="llama3.2",\n    messages=[{"role": "user", "content": "What is Phnom Penh famous for?"}],\n)\nprint(resp["message"]["content"])`, 'code'),
  K.ex('Call the Ollama REST API with requests (no streaming).', `import requests\nr = requests.post(\n    "http://localhost:11434/api/generate",\n    json={"model": "llama3.2", "prompt": "Why is the sky blue?", "stream": False},\n)\nprint(r.json()["response"])`, 'code'),
  K.ex('Reuse the OpenAI SDK with a local Ollama model.', `from openai import OpenAI\nclient = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")   # the key is ignored\nresp = client.chat.completions.create(\n    model="llama3.2",\n    messages=[{"role": "user", "content": "Hello!"}],\n)\nprint(resp.choices[0].message.content)`, 'code', 'Only base_url changes, so the same code can switch between local and cloud.'),
]

export const QUESTIONS: Q[] = [...nn, ...nnX, ...fe, ...feX, ...km, ...kmX, ...cnn, ...cnnX, ...emb, ...embX, ...tr, ...trX,
  ...llm, ...llmX, ...pe, ...peX, ...api, ...apiX, ...aif, ...aifX, ...oss, ...ossX]
export const lessonTitle = (id: string) => LESSONS.find((l) => l.id === id)?.title || id
