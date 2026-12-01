<?php
namespace App\Backend\Controllers;

use App\Backend\Config\Database;
use mysqli;
use mysqli_sql_exception;
use Throwable;

class ReviewController {
    private mysqli $db;

    public function __construct(?mysqli $db = null)
    {
        mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
        $this->db = $db ?? (new Database())->getConnection();
    }

    public function addReview( string $title, string $body, int $rating, int $account_id, int $user_id ) {
        // insert review in the database
        $query = "
        INSERT INTO Reviews (Title,Body,ProductID,Rating,UserID,Created,Updated)
        VALUES (?,?,?,?,?,NOW(),NOW() )
        ";

        try {
            $stmt = $this -> db -> prepare( $query );
            $stmt -> bind_param('ssiii',$title,$body,$rating,$account_id,$user_id);
        }
        catch( mysqli_sql_exception $sqlexc ) {
            error_log('Login SQL error: ' . $sqlexc->getMessage());
            return $this->sendResponse(false, 'Login failed due to a database error.');
        }
        catch( Throwable $exc ) {
            error_log('Review insert unexpected error: ' . $exc->getMessage());
            return $this->sendResponse(false, 'An unexpected error occurred during login.');
        }


    }

    public function getProductReviews(int $id ) {
        // get reviews for a product
    }

    public function getUserReviews(int $account_id ) {
        // get reviews of a user
    }

    // send response back
    private function sendResponse(bool $status, ?string $message = null, ?array $data = [] ):array
    {
        return [
            'success' => $status,
            'error' => $message,
            'data' => $data,
        ];
    }
}